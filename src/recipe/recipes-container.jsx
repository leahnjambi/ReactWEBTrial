import Recipe from './recipe'
import '../App.css'
import recipe1 from '../assets/recipe/recipe1.webp'
import recipe3 from '../assets/recipe/recipe3.webp'
import recipe4 from '../assets/recipe/recipe4.webp'
import recipe5 from '../assets/recipe/recipe5.webp'
import recipe6 from '../assets/recipe/recipe6.webp'
import recipe7 from '../assets/recipe/recipe7.webp'
import recipe8 from '../assets/recipe/recipe8.webp'
import recipe9 from '../assets/recipe/recipe9.webp'
import recipe2 from '../assets/recipe/wild_rice_salad2.webp'

function RecipeContainer(){
    return(
        <section className='recipe-section'>
            <h1>Our Recipe</h1>
            <div className='recipe-container'>

                <Recipe
                image={recipe1}
                imagetitle={"salad recipe"}
                />
                <Recipe
                image={recipe2}
                imagetitle={"salad recipe"}
                /><Recipe
                image={recipe3}
                imagetitle={"salad recipe"}
                /><Recipe
                image={recipe4}
                imagetitle={"salad recipe"}
                /><Recipe
                image={recipe5}
                imagetitle={"salad recipe"}
                /><Recipe
                image={recipe6}
                imagetitle={"salad recipe"}
                /><Recipe
                image={recipe7}
                imagetitle={"salad recipe"}
                /><Recipe
                image={recipe8}
                imagetitle={"salad recipe"}
                />
                <Recipe
                image={recipe9}
                imagetitle={"salad recipe"}
                />
            </div>

        </section>
    )
}
export default RecipeContainer;