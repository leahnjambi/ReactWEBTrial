function Story({ title, content, image }) {
    return (
        <div className="story-container w-100% h-auto flex flex-col md:flex-row items-center justify-center p-4 md:p-8 gap-4">
            <div className="story-text flex flex-col gap-2 items-center text-center md:items-center justify-center">
                {content}
            </div>
            <div className="story-image">
                <img src={image} alt={title} />
            </div>
        </div>

    )
}
export default Story;