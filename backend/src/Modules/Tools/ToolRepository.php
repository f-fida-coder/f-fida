<?php
namespace App\Modules\Tools;
use App\Core\BaseRepository;

class ToolRepository extends BaseRepository {
    protected function getTableName(): string { return 'tools'; }

    public function findPublishedBySlug(string $slug): ?array {
        $stmt = $this->db->prepare("SELECT * FROM {$this->table} WHERE slug = ? AND status = 'published'");
        $stmt->execute([$slug]);
        $result = $stmt->fetch();
        return $result ?: null;
    }

    public function getFeatured(): array {
        $stmt = $this->db->query("SELECT * FROM {$this->table} WHERE is_featured = 1 AND status = 'published' ORDER BY created_at DESC");
        return $stmt->fetchAll();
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

    public function create(array $data): int|false {
        $sql = "INSERT INTO {$this->table} 
                (author_id, tool_category_id, title, slug, excerpt, content, external_url, demo_url, tutorial_url, tool_type, pricing_type, status, is_featured, meta_title, meta_description, canonical_url, published_at) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        
        $published_at = ($data['status'] ?? 'draft') === 'published' ? date('Y-m-d H:i:s') : null;

        $stmt = $this->db->prepare($sql);
        $success = $stmt->execute([
            $data['author_id'],
            $data['tool_category_id'] ?? null,
            $data['title'], 
            $data['slug'], 
            $data['excerpt'] ?? null, 
            $data['content'] ?? null, 
            $data['external_url'] ?? null, 
            $data['demo_url'] ?? null,
            $data['tutorial_url'] ?? null,
            $data['tool_type'] ?? 'external', 
            $data['pricing_type'] ?? 'free', 
            $data['status'] ?? 'draft',
            (int)($data['is_featured'] ?? 0),
            $data['meta_title'] ?? null,
            $data['meta_description'] ?? null,
            $data['canonical_url'] ?? null,
            $published_at
        ]);
        return $success ? (int)$this->db->lastInsertId() : false;
    }

    public function update(int $id, array $data): bool {
        $sql = "UPDATE {$this->table} SET 
                tool_category_id = ?, title = ?, slug = ?, excerpt = ?, content = ?, external_url = ?, demo_url = ?, tutorial_url = ?, tool_type = ?, pricing_type = ?, status = ?, is_featured = ?, meta_title = ?, meta_description = ?, canonical_url = ?";
                
        $params = [
            $data['tool_category_id'] ?? null,
            $data['title'], 
            $data['slug'], 
            $data['excerpt'] ?? null, 
            $data['content'] ?? null, 
            $data['external_url'] ?? null, 
            $data['demo_url'] ?? null,
            $data['tutorial_url'] ?? null,
            $data['tool_type'] ?? 'external', 
            $data['pricing_type'] ?? 'free', 
            $data['status'] ?? 'draft',
            (int)($data['is_featured'] ?? 0),
            $data['meta_title'] ?? null,
            $data['meta_description'] ?? null,
            $data['canonical_url'] ?? null
        ];

        // Ensure published_at tracks status transitions if not already published
        if (($data['status'] ?? '') === 'published') {
            $existing = $this->findById($id);
            if (!$existing['published_at']) {
                $sql .= ", published_at = ?";
                $params[] = date('Y-m-d H:i:s');
            }
        }

        $sql .= " WHERE id = ?";
        $params[] = $id;

        $stmt = $this->db->prepare($sql);
        return $stmt->execute($params);
    }
}
