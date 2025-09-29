# recipes/views.py

from rest_framework import viewsets, permissions
from django.utils.decorators import method_decorator  # <-- ADD THIS LINE
from django.views.decorators.csrf import csrf_exempt  # <-- ADD THIS LINE
from .models import Recipe, Ingredient, Category
from .serializers import RecipeSerializer, IngredientSerializer, CategorySerializer

# ADD THIS LINE to bypass CSRF protection for this ViewSet during local development
@method_decorator(csrf_exempt, name='dispatch') 
class RecipeViewSet(viewsets.ModelViewSet):
    """
    API endpoint that allows recipes to be viewed, created, edited, or deleted.
    """
    queryset = Recipe.objects.all().order_by('-date_posted')
    serializer_class = RecipeSerializer
    
    # We require users to be authenticated to make changes
    permission_classes = [permissions.IsAuthenticatedOrReadOnly] 

    def perform_create(self, serializer):
        """Saves the user who created the recipe."""
        serializer.save(created_by=self.request.user)

class IngredientViewSet(viewsets.ModelViewSet):
    """
    API endpoint that allows ingredients to be viewed or edited.
    """
    queryset = Ingredient.objects.all().order_by('name')
    serializer_class = IngredientSerializer
    # Only authenticated users can manage the master list of ingredients
    permission_classes = [permissions.IsAdminUser] 


class CategoryViewSet(viewsets.ModelViewSet):
    """
    API endpoint that allows categories to be viewed or edited.
    """
    queryset = Category.objects.all().order_by('name')
    serializer_class = CategorySerializer
    # Only authenticated users can manage categories
    permission_classes = [permissions.IsAdminUser]