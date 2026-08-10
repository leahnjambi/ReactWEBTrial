import product from '../assets/heroimage.jpg'
import Product from './product';

function Productsection() {
    return (
        <section className='products-section bg-[#E5E7EB] h-auto w-100% flex flex-col items-center justify-center p-4 md:p-8 gap-4    '>
            <h1 className='text-4xl font-bold text-center'>Our Products</h1>
            <Product
                image={product}
                title={"All Products"}
                paragraph={"True To Nature"}
                buttontext={"Shop Naturalli Products"}
            />
        </section>

    );
}
export default Productsection;