import logging
from .repository import TodoRepository

logger = logging.getLogger(__name__)


class TodoService:
    def __init__(self, repository: TodoRepository):
        self.repository = repository

    def get_all_todos(self):
        return self.repository.find_all()

    def create_todo(self, description: str):
        cleaned = (description or '').strip()
        if not cleaned:
            raise ValueError("Todo description cannot be empty.")

        return self.repository.create(cleaned)
