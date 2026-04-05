"""
Test script for numerical methods backend
Run this to verify all algorithms work correctly
"""

import requests
import json

BASE_URL = "http://localhost:5000/api"

def test_health():
    """Test health endpoint"""
    print("\n🔍 Testing health endpoint...")
    response = requests.get(f"{BASE_URL}/health")
    print(f"✓ Status: {response.status_code}")
    print(f"✓ Response: {response.json()}")

def test_bisection():
    """Test bisection method"""
    print("\n🔍 Testing Bisection Method...")
    data = {
        "equation": "x^3 - 2*x - 5",
        "method": "bisection",
        "a": 1,
        "b": 3,
        "tolerance": 0.0001,
        "max_iterations": 50
    }
    response = requests.post(f"{BASE_URL}/solve", json=data)
    result = response.json()
    print(f"✓ Root found: {result.get('root')}")
    print(f"✓ Iterations: {result.get('iterations')}")
    print(f"✓ Converged: {result.get('converged')}")

def test_newton_raphson():
    """Test Newton-Raphson method"""
    print("\n🔍 Testing Newton-Raphson Method...")
    data = {
        "equation": "x^2 - 4",
        "method": "newton_raphson",
        "x0": 1,
        "tolerance": 0.0001,
        "max_iterations": 50
    }
    response = requests.post(f"{BASE_URL}/solve", json=data)
    result = response.json()
    print(f"✓ Root found: {result.get('root')}")
    print(f"✓ Iterations: {result.get('iterations')}")
    print(f"✓ Converged: {result.get('converged')}")

def test_all_methods():
    """Test all 5 methods"""
    print("\n🔍 Testing all methods...")
    
    test_cases = [
        {
            "name": "Bisection",
            "data": {
                "equation": "x^2 - 4",
                "method": "bisection",
                "a": 0, "b": 5,
                "tolerance": 0.0001,
                "max_iterations": 50
            }
        },
        {
            "name": "Regula Falsi",
            "data": {
                "equation": "x^2 - 4",
                "method": "regula_falsi",
                "a": 0, "b": 5,
                "tolerance": 0.0001,
                "max_iterations": 50
            }
        },
        {
            "name": "Newton-Raphson",
            "data": {
                "equation": "x^2 - 4",
                "method": "newton_raphson",
                "x0": 1,
                "tolerance": 0.0001,
                "max_iterations": 50
            }
        },
        {
            "name": "Secant",
            "data": {
                "equation": "x^2 - 4",
                "method": "secant",
                "x0": 1, "x1": 3,
                "tolerance": 0.0001,
                "max_iterations": 50
            }
        },
        {
            "name": "Fixed Point Iteration",
            "data": {
                "equation": "x^2 - 4",
                "method": "iteration",
                "x0": 1,
                "tolerance": 0.0001,
                "max_iterations": 50
            }
        }
    ]
    
    for test in test_cases:
        try:
            response = requests.post(f"{BASE_URL}/solve", json=test["data"])
            result = response.json()
            if result.get('converged'):
                print(f"✓ {test['name']}: Root = {result.get('root'):.6f}, Iterations = {result.get('iterations')}")
            else:
                print(f"⚠ {test['name']}: Did not converge")
        except Exception as e:
            print(f"✗ {test['name']}: Error - {str(e)}")

if __name__ == "__main__":
    print("=" * 60)
    print("🧪 NUMERICAL METHODS BACKEND TEST SUITE")
    print("=" * 60)
    print("\nMake sure the backend is running on http://localhost:5000")
    print("Run: cd backend && python app.py")
    
    try:
        test_health()
        test_bisection()
        test_newton_raphson()
        test_all_methods()
        
        print("\n" + "=" * 60)
        print("✅ ALL TESTS COMPLETED")
        print("=" * 60)
        
    except requests.exceptions.ConnectionError:
        print("\n❌ ERROR: Cannot connect to backend!")
        print("Make sure the Flask server is running on http://localhost:5000")
    except Exception as e:
        print(f"\n❌ ERROR: {str(e)}")
