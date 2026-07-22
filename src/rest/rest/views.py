import os
import logging
from pymongo import MongoClient
from pymongo.errors import PyMongoError
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .repository import TodoRepository
from .services import TodoService

logger = logging.getLogger(__name__)

mongo_host = os.environ.get("MONGO_HOST", "mongo")
mongo_port = os.environ.get("MONGO_PORT", "27017")
mongo_uri = f"mongodb://{mongo_host}:{mongo_port}"

db = MongoClient(mongo_uri)['test_db']
todo_service = TodoService(TodoRepository(db))


class TodoListView(APIView):
    def get(self, request):
        try:
            todos = todo_service.get_all_todos()
            return Response(todos, status=status.HTTP_200_OK)
        except PyMongoError:
            return Response({'error': 'Failed to fetch todos'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    def post(self, request):
        description = request.data.get('description', '')
        try:
            todo = todo_service.create_todo(description)
            return Response(todo, status=status.HTTP_201_CREATED)
        except ValueError as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
        except PyMongoError:
            return Response({'error': 'Failed to create todo'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
