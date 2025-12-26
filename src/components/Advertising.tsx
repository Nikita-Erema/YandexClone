interface advertisingInterface {
    imageUrl: string
    alt?: string
}

export function Advertising({imageUrl, alt}: advertisingInterface) {
    return (
        <div className="add-box">
            <img src={imageUrl} alt={alt}  className="add-image"/>
        </div>
    )
}

/**
 * компонент в котором находиться реклама
 * @param imageUrl: string  url и alt через props
 * @param alt:string
 */