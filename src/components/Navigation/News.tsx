interface newsInterface {
    imageUrl?: string
    newsText: string
}

export function News({imageUrl, newsText}: newsInterface) {

    return (
        <div className="news">
            <img src={imageUrl} alt="news" className="image-news-nav"/>
            <p>{newsText}</p>
        </div>
    )
}
/**
 * компонент новостей, тоже общий вид т.к. они все одинаковые
 */