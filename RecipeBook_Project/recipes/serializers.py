# recipes/serializers.py

from rest_framework import serializers
from .models import Recipe, Ingredient, Category, RecipeIngredient

class IngredientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ingredient
        fields = ['id', 'name']

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']

class RecipeIngredientSerializer(serializers.ModelSerializer):
    # This ensures the ingredient name is displayed, not just the ID
    ingredient_name = serializers.CharField(source='ingredient.name', read_only=True)

    class Meta:
        model = RecipeIngredient
        # 'ingredient' is the FK, 'quantity' is the extra field on the through table
        fields = ['ingredient', 'ingredient_name', 'quantity']

class RecipeSerializer(serializers.ModelSerializer):
    # Use nested serializers to display related data
    category_name = serializers.CharField(source='category.name', read_only=True)
    created_by_username = serializers.CharField(source='created_by.username', read_only=True)
    
    # This uses the through-model serializer to show the full list of ingredients with quantities
    recipe_ingredients = RecipeIngredientSerializer(source='recipeingredient_set', many=True, read_only=True)

    class Meta:
        model = Recipe
        fields = [
            'id', 'title', 'category', 'category_name', 'created_by', 'created_by_username',
            'description', 'instructions', 'prep_time', 'cook_time', 'servings',
            'date_posted', 
            # REMOVED: 'image' - Since it's not in the model anymore
            'recipe_ingredients'
        ]
        # NOTE: If you set 'created_by' as 'read_only_fields', you must ensure it's
        # set automatically in your view/viewset using perform_create().
        read_only_fields = ['created_by']