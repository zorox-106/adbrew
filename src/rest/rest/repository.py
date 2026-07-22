import logging
from pymongo.collection import Collection
from pymongo.errors import PyMongoError

logger = logging.getLogger(__name__)

TODO_COLLECTION = "todos"


class TodoRepository:
    """
    Handles all direct MongoDB operations for the Todo collection.
    Separates data access from business logic (Single Responsibility Principle).
    """

    def __init__(self, db):
        self._collection: Collection = db[TODO_COLLECTION]

    def find_all(self) -> list:
        """Retrieve all todo documents, excluding internal MongoDB _id."""
        try:
            return list(self._collection.find({}, {"_id": 0}))
        except PyMongoError as e:
            logger.error("Failed to fetch todos from MongoDB: %s", e)
            raise

    def create(self, description: str) -> dict:
        """Insert a new todo document and return it (without _id)."""
        try:
            document = {"description": description}
            self._collection.insert_one(document)
            return {"description": description}
        except PyMongoError as e:
            logger.error("Failed to insert todo into MongoDB: %s", e)
            raise
