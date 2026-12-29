interface TagListProps {
    tags: string[];
}

export default function TagList({ tags }: TagListProps) {
    return (
        <div className="tags">
            {tags.map((tag) => (
                <span key={tag}>{tag}</span>
            ))}
        </div>
    );
}
