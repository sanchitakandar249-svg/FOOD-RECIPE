import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AddFoodRecipe() {
    const [recipeData, setRecipeData] = useState({})
    const navigate = useNavigate()

    // Handle input changes
    const onHandleChange = (e) => {
        let val;
        if (e.target.name === "ingredients") {
            // Split by comma to array
            val = e.target.value.split(",").map(i => i.trim());
        } else if (e.target.name === "file") {
            val = e.target.files[0];
        } else {
            val = e.target.value;
        }
        setRecipeData(prev => ({ ...prev, [e.target.name]: val }));
    }

    // Handle form submission
    const onHandleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("title", recipeData.title || "");
        formData.append("time", recipeData.time || "");
        formData.append("instructions", recipeData.instructions || "");

        // Ingredients stringify
        if (recipeData.ingredients) {
            formData.append("ingredients", JSON.stringify(recipeData.ingredients));
        }

        // File
        if (recipeData.file) {
            formData.append("file", recipeData.file);
        }

        try {
            await axios.post("http://localhost:5000/recipe", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'authorization': 'bearer ' + localStorage.getItem("token")
                }
            });
            navigate("/");
        } catch (err) {
            console.error("Error adding recipe:", err);
        }
    }

    return (
        <div className='container'>
            <form className='form' onSubmit={onHandleSubmit}>
                <div className='form-control'>
                    <label>Title</label>
                    <input type="text" className='input' name="title" onChange={onHandleChange} />
                </div>

                <div className='form-control'>
                    <label>Time</label>
                    <input type="text" className='input' name="time" onChange={onHandleChange} />
                </div>

                <div className='form-control'>
                    <label>Ingredients (comma separated)</label>
                    <textarea className='input-textarea' name="ingredients" rows="5" onChange={onHandleChange}></textarea>
                </div>

                <div className='form-control'>
                    <label>Instructions</label>
                    <textarea className='input-textarea' name="instructions" rows="5" onChange={onHandleChange}></textarea>
                </div>

                <div className='form-control'>
                    <label>Recipe Image</label>
                    <input type="file" className='input' name="file" onChange={onHandleChange} />
                </div>

                <button type="submit">Add Recipe</button>
            </form>
        </div>
    )
}
 