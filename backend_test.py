import requests
import sys
from datetime import datetime
import json

class AdvanceIAAPITester:
    def __init__(self, base_url="https://ai-photo-builder-2.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            
            result = {
                "test_name": name,
                "endpoint": endpoint,
                "method": method,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "success": success,
                "response_data": None,
                "error": None
            }

            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    result["response_data"] = response.json()
                    print(f"   Response: {json.dumps(result['response_data'], indent=2)[:200]}...")
                except:
                    result["response_data"] = response.text[:200]
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    result["error"] = error_data
                    print(f"   Error: {error_data}")
                except:
                    result["error"] = response.text
                    print(f"   Error: {response.text}")

            self.test_results.append(result)
            return success, result["response_data"] if success else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            result = {
                "test_name": name,
                "endpoint": endpoint,
                "method": method,
                "expected_status": expected_status,
                "actual_status": None,
                "success": False,
                "response_data": None,
                "error": str(e)
            }
            self.test_results.append(result)
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        success, response = self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200
        )
        return success

    def test_get_faq(self):
        """Test FAQ endpoint"""
        success, response = self.run_test(
            "Get FAQ Data",
            "GET",
            "faq",
            200
        )
        
        if success and isinstance(response, list):
            print(f"   ✅ FAQ returned {len(response)} items")
            if len(response) > 0:
                first_item = response[0]
                required_fields = ['id', 'question', 'answer']
                for field in required_fields:
                    if field not in first_item:
                        print(f"   ⚠️  Missing field '{field}' in FAQ item")
                        return False
                print(f"   ✅ FAQ items have correct structure")
        elif success:
            print(f"   ⚠️  FAQ response is not a list: {type(response)}")
            return False
            
        return success

    def test_get_curriculum(self):
        """Test curriculum endpoint"""
        success, response = self.run_test(
            "Get Curriculum Data",
            "GET",
            "curriculum",
            200
        )
        
        if success and isinstance(response, list):
            print(f"   ✅ Curriculum returned {len(response)} modules")
            if len(response) > 0:
                first_item = response[0]
                required_fields = ['id', 'number', 'title', 'description', 'icon']
                for field in required_fields:
                    if field not in first_item:
                        print(f"   ⚠️  Missing field '{field}' in curriculum module")
                        return False
                print(f"   ✅ Curriculum modules have correct structure")
                
                # Check if we have 6 modules as expected
                if len(response) == 6:
                    print(f"   ✅ Correct number of curriculum modules (6)")
                else:
                    print(f"   ⚠️  Expected 6 modules, got {len(response)}")
        elif success:
            print(f"   ⚠️  Curriculum response is not a list: {type(response)}")
            return False
            
        return success

    def test_register_user(self):
        """Test user registration"""
        test_data = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": f"test_{datetime.now().strftime('%H%M%S')}@example.com"
        }
        
        success, response = self.run_test(
            "Register User",
            "POST",
            "register",
            200,
            data=test_data
        )
        
        if success and isinstance(response, dict):
            required_fields = ['id', 'name', 'email', 'created_at']
            for field in required_fields:
                if field not in response:
                    print(f"   ⚠️  Missing field '{field}' in registration response")
                    return False
            
            if response['name'] == test_data['name'] and response['email'] == test_data['email']:
                print(f"   ✅ Registration data matches input")
            else:
                print(f"   ⚠️  Registration data mismatch")
                return False
                
        elif success:
            print(f"   ⚠️  Registration response is not a dict: {type(response)}")
            return False
            
        return success

    def test_registration_validation(self):
        """Test registration with invalid data"""
        # Test empty data
        success, response = self.run_test(
            "Register with Empty Data",
            "POST",
            "register",
            422,  # Expecting validation error
            data={}
        )
        
        # Test missing email
        success2, response2 = self.run_test(
            "Register with Missing Email",
            "POST",
            "register",
            422,  # Expecting validation error
            data={"name": "Test User"}
        )
        
        return success and success2

    def test_registration_count(self):
        """Test registration count endpoint"""
        success, response = self.run_test(
            "Get Registration Count",
            "GET",
            "registrations/count",
            200
        )
        
        if success and isinstance(response, dict) and 'count' in response:
            print(f"   ✅ Registration count: {response['count']}")
        elif success:
            print(f"   ⚠️  Invalid registration count response: {response}")
            return False
            
        return success

def main():
    print("🚀 Starting Advanse IA API Tests")
    print("=" * 50)
    
    tester = AdvanceIAAPITester()
    
    # Run all tests
    tests = [
        tester.test_root_endpoint,
        tester.test_get_faq,
        tester.test_get_curriculum,
        tester.test_register_user,
        tester.test_registration_validation,
        tester.test_registration_count,
    ]
    
    for test in tests:
        try:
            test()
        except Exception as e:
            print(f"❌ Test failed with exception: {str(e)}")
    
    # Print summary
    print("\n" + "=" * 50)
    print(f"📊 Test Summary:")
    print(f"   Tests run: {tester.tests_run}")
    print(f"   Tests passed: {tester.tests_passed}")
    print(f"   Success rate: {(tester.tests_passed/tester.tests_run*100):.1f}%")
    
    # Print failed tests
    failed_tests = [r for r in tester.test_results if not r['success']]
    if failed_tests:
        print(f"\n❌ Failed Tests:")
        for test in failed_tests:
            error_msg = test['error'] or f"Status {test['actual_status']} != {test['expected_status']}"
            print(f"   - {test['test_name']}: {error_msg}")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())