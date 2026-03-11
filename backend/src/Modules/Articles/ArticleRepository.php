<?php
namespace App\Modules\Articles;
use App\Core\BaseRepository;

class ArticleRepository extends BaseRepository {
    protected function getTableName(): string { return 'articles'; }

    public function findPublishedBySlug(string $slug): ?array {
        $stmt = $this->db->prepare("SELECT * FROM {$this->table} WHERE slug = ? AND status = 'published'");
        $stmt->execute([$slug]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public function create(array $data): int|false {
        $sql = "INSERT INTO {$this->table} 
                (author_id, category_id, title, slug, excerpt, content, featured_image_id, status, is_featured, meta_title, meta_description, canonical_url, youtube_url, published_at) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        $stmt = $this->db->prepare($sql);
        
        $published_at = ($data['status'] ?? 'draft') === 'published' ? date('Y-m-d H:i:s') : null;

        $success = $stmt->execute([
            $data['author_id'] ?? 1,
            $data['category_id'] ?? null, 
            $data['title'], 
            $data['slug'], 
            $data['excerpt'] ?? null, 
            $data['content'] ?? null, 
            $data['featured_image_id'] ?? null,
            $data['status'] ?? 'draft',
            (int)($data['is_featured'] ?? 0),
            $data['meta_title'] ?? null,
            $data['meta_description'] ?? null,
            $data['canonical_url'] ?? null,
            $data['youtube_url'] ?? null,
            $data['published_at'] ?? $published_at
        ]);
        return $success ? (int)$this->db->lastInsertId() : false;
    }

    public function update(int $id, array $data): bool {
        $sql = "UPDATE {$this->table} SET 
                category_id = ?, title = ?, slug = ?, excerpt = ?, content = ?, featured_image_id = ?, status = ?, is_featured = ?, meta_title = ?, meta_description = ?, canonical_url = ?, youtube_url = ?
                WHERE id = ?";
        $stmt = $this->db->prepare($sql);
        return $stmt->execute([
            $data['category_id'] ?? null, 
            $data['title'], 
            $data['slug'], 
            $data['excerpt'] ?? null, 
            $data['content'] ?? null, 
            $data['featured_image_id'] ?? null,
            $data['status'] ?? 'draft',
            (int)($data['is_featured'] ?? 0),
            $data['meta_title'] ?? null,
            $data['meta_description'] ?? null,
            $data['canonical_url'] ?? null,
            $data['youtube_url'] ?? null,
            $id
        ]);
    }

    public function slugExists(string $slug, ?int $exclude_id = null): bool {
        if ($exclude_id) {
            $stmt = $this->db->prepare("SELECT COUNT(*) FROM {$this->table} WHERE slug = ? AND id != ?");
            $stmt->execute([$slug, $exclude_id]);
        } else {
            $stmt = $this->db->prepare("SELECT COUNT(*) FROM {$this->table} WHERE slug = ?");
            $stmt->execute([$slug]);
        }
        return $stmt->fetchColumn() > 0;
    }
}
