import { useState } from "react";

const Main = () => {
  const [ingredients, setingredients] = useState([])

  const ingrdientsList = ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))

  function addIngredient(formData) {
    const newIngredient = formData.get('ingredient')
    setingredients(prevIngredients => [...prevIngredients, newIngredient])
  }

  return (
    <main>
      <form action={addIngredient} className="add-ingredient-form">
              <input type="text" aria-label="Add ingredient" placeholder="e.g. oregano" id="input-ingredient" name="ingredient"/>
              <button>Add ingredient</button>
      </form>
    
      <div>
        { ingrdientsList.length > 0 && 
        <section>
          <h2>Ingredient on hand:</h2>
          <ul className="ingredients-list" aria-live="polite">
            {
              ingrdientsList
            }
          </ul>
          <div className="get-recipe-container">
            <div>
              <h3>Ready for a recipe?</h3>
              <p>Generate a recipe from your list of ingredients.</p>
            </div>
            <button>Get a recipe</button>
          </div>
        </section>
        }
      </div>
    </main>
  )
}



export default Main