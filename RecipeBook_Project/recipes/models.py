# recipes/models.py

from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone

# ------------------------------------------------------------------
# 1. Define models that other models depend on (Category and Ingredient)
# ------------------------------------------------------------------

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)

    class Meta:
        verbose_name_plural = "Categories" 
        
    def __str__(self):
        return self.name

class Ingredient(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name

# ------------------------------------------------------------------
# 2. Define Recipe (Depends on Category and User)
# ------------------------------------------------------------------

class Recipe(models.Model):
    # Foreign Keys point to classes defined above or imported (User)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, blank=True)
    created_by = models.ForeignKey(User, on_delete=models.CASCADE)
    
    title = models.CharField(max_length=255)
    description = models.TextField()
    instructions = models.TextField()
    prep_time = models.IntegerField()  # in minutes
    cook_time = models.IntegerField()   # in minutes
    servings = models.IntegerField()
    date_posted = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ['-date_posted']

    def __str__(self):
        return self.title


class RecipeIngredient(models.Model):
    # Foreign Keys point to classes defined above
    recipe = models.ForeignKey(Recipe, on_delete=models.CASCADE)
    ingredient = models.ForeignKey(Ingredient, on_delete=models.CASCADE)
    quantity = models.CharField(max_length=50) # e.g., "1 cup", "2 tsp"

    def __str__(self):
        return f"{self.quantity} of {self.ingredient.name} for {self.recipe.title}"