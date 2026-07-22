import logging
from .repository import TodoRepository
from pymongo.errors import PyMongoError

logger = logging.getLogger(__name__)


class TodoService:
    """
    Business logic layer for Todo operations.
    Validates inputs and delegates persistence to the repository.
    Follows the Single Responsibility Principle — views stay thin.
    """

    def __init__(self, repository: TodoRepository):
        self._repository = repository

    def get_all_todos(self) -> list:
        """Return all todo items from the database."""
        return self._repository.find_all()

    def create_todo(self, description: str) -> dict:
        """
        Validate and create a new todo item.
        Raises ValueError for invalid input.
        Raises PyMongoError on database failure (propagated from repository).
        """
        if not description or not description.strip():
            raise ValueError("Todo description must not be empty.")

        return self._repository.create(description.strip())
