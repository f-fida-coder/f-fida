<?php
namespace App\Modules\Tools;
use App\Core\Response;

class ToolController {
    private ToolRepository $repository;

    public function __construct() {
        $this->repository = new ToolRepository();
    }

    public function index(): void {
        $tools = $this->repository->findAll(50, 0); // Need to filter by published ideally, but basic for now.
        Response::json(['status' => 'success', 'data' => $tools]);
    }

    public function featured(): void {
        $tools = $this->repository->getFeatured();
        Response::json(['status' => 'success', 'data' => $tools]);
    }

    public function show($slug): void {
        $tool = $this->repository->findPublishedBySlug($slug);
        if (!$tool) {
            Response::error('Tool not published or not found', 404);
        }
        Response::json(['status' => 'success', 'data' => $tool]);
    }

    public function adminIndex(): void {
        $tools = $this->repository->findAll();
        Response::json(['status' => 'success', 'data' => $tools]);
    }

    public function showAdmin($id): void {
        $tool = $this->repository->findById((int)$id);
        if (!$tool) {
            Response::error('Tool not found', 404);
        }
        Response::json(['status' => 'success', 'data' => $tool]);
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
            Response::json(['status' => 'success', 'message' => 'Tool created successfully.', 'data' => ['id' => $id]], 201);
        } else {
            Response::error('Failed to create tool.', 500);
        }
    }

    public function update($id): void {
        $input = json_decode(file_get_contents('php://input'), true);
        
        $tool = $this->repository->findById((int)$id);
        if (!$tool) {
            Response::error('Tool not found', 404);
        }

        if (empty($input['title'])) {
            Response::error('Validation Failed: Title is required.', 422);
        }

        if (!empty($input['slug']) && $input['slug'] !== $tool['slug']) {
            $input['slug'] = $this->generateSlug($input['slug'], (int)$id);
        } else {
            $input['slug'] = $tool['slug'];
        }

        $success = $this->repository->update((int)$id, $input);

        if ($success) {
            Response::json(['status' => 'success', 'message' => 'Tool updated successfully.']);
        } else {
            Response::error('Failed to update tool.', 500);
        }
    }

    public function destroy($id): void {
        $tool = $this->repository->findById((int)$id);
        if (!$tool) {
            Response::error('Tool not found', 404);
        }

        $success = $this->repository->delete((int)$id);

        if ($success) {
            Response::json(['status' => 'success', 'message' => 'Tool deleted successfully.']);
        } else {
            Response::error('Failed to delete tool.', 500);
        }
    }
}
