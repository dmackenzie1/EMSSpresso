import { Card } from '../components/Card';
import { sciencePosts } from '../data/sciencePosts';

export function Science() {
  return (
    <div className="space-y-4">
      {sciencePosts.map((post) => (
        <Card key={post.title} title={post.title}>
          <div className="space-y-3 text-slate-100/95">
            {post.paragraphs.map((paragraph, index) => (
              <p key={`${post.title}-${index}`}>{paragraph}</p>
            ))}
          </div>
          <div className="science-meta" aria-label={`Post metadata for ${post.title}`}>
            <span>{post.icon}</span>
            <span>{post.category}</span>
            <span>•</span>
            <span>{post.author}</span>
            <span>•</span>
            <span>{post.publishedAt}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}
