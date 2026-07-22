import json
import logging
import os

from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from pymongo import MongoClient
from pymongo.errors import PyMongoError

from .repository import TodoRepository
from .services import TodoService

logger = logging.getLogger(__name__)

# ──────────────────────────────────────────────────────────────────────────────
# MongoDB connection — shared at module level (single connection pool)
# ──────────────────────────────────────────────────────────────────────────────
mongo_uri = "mongodb://" + os.environ["MONGO_HOST"] + ":" + os.environ["MONGO_PORT"]
db = MongoClient(mongo_uri)["test_db"]

# ──────────────────────────────────────────────────────────────────────────────
# Dependency wiring — compose repository → service
# ──────────────────────────────────────────────────────────────────────────────
_todo_repository = TodoRepository(db)
_todo_service = TodoService(_todo_repository)


class TodoListView(APIView):
    """
    Thin view layer — only responsible for HTTP request/response handling.
    All business logic and data access is delegated to TodoService.

    GET  /todos/  → Return all todos
    POST /todos/  → Create a new todo
    """

    def get(self, request):
        try:
            todos = _todo_service.get_all_todos()
            return Response(todos, status=status.HTTP_200_OK)
        except PyMongoError as e:
            logger.error("Database error on GET /todos: %s", e)
            return Response(
                {"error": "Failed to retrieve todos. Please try again later."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    def post(self, request):
        try:
            description = request.data.get("description", "")
            todo = _todo_service.create_todo(description)
            return Response(todo, status=status.HTTP_201_CREATED)
        except ValueError as e:
            logger.warning("Validation error on POST /todos: %s", e)
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        except PyMongoError as e:
            logger.error("Database error on POST /todos: %s", e)
            return Response(
                {"error": "Failed to create todo. Please try again later."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )
