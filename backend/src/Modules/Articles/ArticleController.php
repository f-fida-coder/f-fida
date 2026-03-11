<?php
namespace App\Modules\Articles;
use App\Core\Response;

class ArticleController {
    private ArticleRepository $repository;

    public function __construct() {
        $this->repository = new ArticleRepository();
    }

    // --- Public Content View Logic ---
    public function index(): void {
        $articles = $this->repository->findAll(50, 0);
        Response::json(['status' => 'success', 'data' => $articles]);
    }

    public function show($slug): void {
        $article = $this->repository->findPublishedBySlug($slug);
        if (!$article) {
            Response::error('Article not published or not found', 404);
        }
        Response::json(['status' => 'success', 'data' => $article]);
    }

    // --- Admin CMS Implementation Logic ---
    public function adminIndex(): void {
        $articles = $this->repository->findAll();
        Response::json(['status' => 'success', 'data' => $articles]);
    }

    public function showAdmin($id): void {
        $article = $this->repository->findById((int)$id);
        if (!$article) {
            Response::error('Article not found', 404);
        }
        Response::json(['status' => 'success', 'data' => $article]);
    }

    private function generateSlug(string $title, ?int $exclude_id = null): string {
        $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $title)));
        $originalSlug = $slug;
        $counter = 1;
        while ($this->repository->slugExists($slug, $exclude_id)) {
            $slug = $originalSlug . '-' . $counter;
            $counter++;
        }
        return $slug;
    }

    public function store(): void {
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (empty($input['title'])) {
            Response::error('Validation Failed: Title is required.', 422);
        }

        $input['slug'] = !empty($input['slug']) ? $this->generateSlug($input['slug']) : $this->generateSlug($input['title']);

        global $authUser;
        $input['author_id'] = $authUser['sub'] ?? 1;

        $id = $this->repository->create($input);

        if ($id) {
            Response::json(['status' => 'success', 'message' => 'Article created successfully.', 'data' => ['id' => $id]], 201);
        } else {
            Response::error('Failed to create article.', 500);
        }
    }

    public function update($id): void {
        $input = json_decode(file_get_contents('php://input'), true);
        
        $article = $this->repository->findById((int)$id);
        if (!$article) {
            Response::error('Article not found', 404);
        }

        if (empty($input['title'])) {
            Response::error('Validation Failed: Title is required.', 422);
        }

        if (!empty($input['slug']) && $input['slug'] !== $article['slug']) {
            $input['slug'] = $this->generateSlug($input['slug'], (int)$id);
        } else {
            $input['slug'] = $article['slug'];
        }

        $success = $this->repository->update((int)$id, $input);

        if ($success) {
            Response::json(['status' => 'success', 'message' => 'Article updated successfully.']);
        } else {
            Response::error('Failed to update article.', 500);
        }
    }

    public function destroy($id): void {
        $article = $this->repository->findById((int)$id);
        if (!$article) {
            Response::error('Article not found', 404);
        }

        $success = $this->repository->delete((int)$id);

        if ($success) {
            Response::json(['status' => 'success', 'message' => 'Article deleted successfully.']);
        } else {
            Response::error('Failed to delete article.', 500);
        }
    }
}
