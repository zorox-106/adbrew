import logging
from pymongo.errors import PyMongoError

logger = logging.getLogger(__name__)


class TodoRepository:
    def __init__(self, db):
        self.collection = db['todos']

    def find_all(self):
        try:
            return list(self.collection.find({}, {'_id': 0}))
        except PyMongoError as e:
            logger.error(f"Error fetching todos from mongo: {e}")
            raise

    def create(self, description: str):
        try:
            doc = {'description': description}
            self.collection.insert_one(doc)
            return {'description': description}
        except PyMongoError as e:
            logger.error(f"Error inserting todo to mongo: {e}")
            raise
