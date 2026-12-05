// Auto-generated from https://github.com/Charlie-533/MCA-Python-Programing-2026-27
export const pythonProjectsData = {
  "repoUrl": "https://github.com/Charlie-533/MCA-Python-Programing-2026-27",
  "units": [
    {
      "id": "unit-1",
      "unitNumber": 1,
      "folderName": "Unit 1 - Foundations of Python and Control Structures",
      "shortTitle": "Unit 1: Foundations & Control",
      "title": "Unit 1: Foundations of Python and Control Structures",
      "description": "Variables, operators, decision-making (if-elif-else), loops (while/for), patterns, and menu-driven logic.",
      "count": 30,
      "programs": [
        {
          "id": "unit-1-p01",
          "codeId": "P01",
          "fileName": "P01_Student_Marks_Percentage.py",
          "originalPath": "Unit No.1/P01_Write a Python program to accept the marks obtained by a student in five subjects and calculate the total marks, average marks, and percentage.py",
          "title": "Student Marks & Percentage",
          "description": "Write a Python program to accept the marks obtained by a student in five subjects and calculate the total marks, average marks, and percentage",
          "code": "# Accept marks in five subjects\n\nm1 = float(input(\"Enter marks in Subject 1: \"))\nm2 = float(input(\"Enter marks in Subject 2: \"))\nm3 = float(input(\"Enter marks in Subject 3: \"))\nm4 = float(input(\"Enter marks in Subject 4: \"))\nm5 = float(input(\"Enter marks in Subject 5: \"))\n\ntotal = m1 + m2 + m3 + m4 + m5\naverage = total / 5\npercentage = (total / 500) * 100\n\nprint(\"Total Marks =\", total)\nprint(\"Average Marks =\", average)\nprint(\"Percentage =\", percentage, \"%\")",
          "sampleInputs": [
            "80",
            "75",
            "85",
            "90",
            "70"
          ],
          "output": "Enter marks in Subject 1: 80\nEnter marks in Subject 2: 75\nEnter marks in Subject 3: 85\nEnter marks in Subject 4: 90\nEnter marks in Subject 5: 70\nTotal Marks = 400.0\nAverage Marks = 80.0\nPercentage = 80.0 %",
          "lines": 15
        },
        {
          "id": "unit-1-p02",
          "codeId": "P02",
          "fileName": "P02_Employee_Salary_Calculator.py",
          "originalPath": "Unit No.1/P02_Write a Python program to accept an employee's basic salary and calculate DA, HRA, gross salary, tax deduction, and net salary.",
          "title": "Employee Salary & Tax Calculator",
          "description": "Write a Python program to accept an employee's basic salary and calculate DA, HRA, gross salary, tax deduction, and net salary",
          "code": "basic = float(input(\"Enter Basic Salary: \"))\n\nda = basic * 10 / 100\nhra = basic * 20 / 100\n\ngross = basic + da + hra\n\ntax = gross * 5 / 100\n\nnet = gross - tax\n\nprint(\"Basic Salary =\", basic)\nprint(\"DA =\", da)\nprint(\"HRA =\", hra)\nprint(\"Gross Salary =\", gross)\nprint(\"Tax Deduction =\", tax)\nprint(\"Net Salary =\", net)",
          "sampleInputs": [
            "20000"
          ],
          "output": "Enter Basic Salary: 20000\nBasic Salary = 20000.0\nDA = 2000.0\nHRA = 4000.0\nGross Salary = 26000.0\nTax Deduction = 1300.0\nNet Salary = 24700.0",
          "lines": 17
        },
        {
          "id": "unit-1-p03",
          "codeId": "P03",
          "fileName": "P03_Electricity_Bill_Calculator.py",
          "originalPath": "Unit No.1/P03_Write a Python program to accept the number of electricity units consumed by a consumer and calculate the electricity bill according to different consumption slabs.",
          "title": "Electricity Bill Slab Calculator",
          "description": "Write a Python program to accept the number of electricity units consumed by a consumer and calculate the electricity bill according to different consumption slabs",
          "code": "units = int(input(\"Enter electricity units consumed: \"))\n\nif units <= 100:\n    bill = units * 1.50\n\nelif units <= 200:\n    bill = (100 * 1.50) + (units - 100) * 2.50\n\nelif units <= 300:\n    bill = (100 * 1.50) + (100 * 2.50) + (units - 200) * 3.50\n\nelse:\n    bill = (100 * 1.50) + (100 * 2.50) + (100 * 3.50) + (units - 300) * 5.00\n\nprint(\"Electricity Units =\", units)\nprint(\"Total Electricity Bill = Rs.\", bill)",
          "sampleInputs": [
            "250"
          ],
          "output": "Enter electricity units consumed: 250\nElectricity Units = 250\nTotal Electricity Bill = Rs. 575.0",
          "lines": 16
        },
        {
          "id": "unit-1-p04",
          "codeId": "P04",
          "fileName": "P04_Time_Duration_Converter.py",
          "originalPath": "Unit No.1/P04_Write a Python program to accept a time duration in seconds and convert it into hours, minutes, and seconds.",
          "title": "Seconds to Hours/Minutes/Seconds",
          "description": "Write a Python program to accept a time duration in seconds and convert it into hours, minutes, and seconds",
          "code": "seconds = int(input(\"Enter time duration in seconds: \"))\n\nhours = seconds // 3600\nremaining = seconds % 3600\n\nminutes = remaining // 60\nseconds = remaining % 60\n\nprint(\"Hours =\", hours)\nprint(\"Minutes =\", minutes)\nprint(\"Seconds =\", seconds)",
          "sampleInputs": [
            "7385"
          ],
          "output": "Enter time duration in seconds: 7385\nHours = 2\nMinutes = 3\nSeconds = 5",
          "lines": 11
        },
        {
          "id": "unit-1-p05",
          "codeId": "P05",
          "fileName": "P05_Product_Bill_Discount_GST.py",
          "originalPath": "Unit No.1/P05_Write a Python program to accept the price and quantity of three products and calculate the subtotal, discount, GST, and final payable amount.",
          "title": "Product Billing with Discount & GST",
          "description": "Write a Python program to accept the price and quantity of three products and calculate the subtotal, discount, GST, and final payable amount",
          "code": "p1 = float(input(\"Enter price of product 1: \"))\nq1 = int(input(\"Enter quantity of product 1: \"))\n\np2 = float(input(\"Enter price of product 2: \"))\nq2 = int(input(\"Enter quantity of product 2: \"))\n\np3 = float(input(\"Enter price of product 3: \"))\nq3 = int(input(\"Enter quantity of product 3: \"))\n\nsubtotal = (p1*q1) + (p2*q2) + (p3*q3)\n\ndiscount = subtotal * 10 / 100\namount = subtotal - discount\n\ngst = amount * 18 / 100\nfinal_amount = amount + gst\n\nprint(\"Subtotal =\", subtotal)\nprint(\"Discount =\", discount)\nprint(\"GST =\", gst)\nprint(\"Final Payable Amount =\", final_amount)",
          "sampleInputs": [
            "250",
            "2",
            "150",
            "3",
            "400",
            "1"
          ],
          "output": "Enter price of product 1: 250\nEnter quantity of product 1: 2\nEnter price of product 2: 150\nEnter quantity of product 2: 3\nEnter price of product 3: 400\nEnter quantity of product 3: 1\nSubtotal = 1350.0\nDiscount = 135.0\nGST = 218.7\nFinal Payable Amount = 1433.7",
          "lines": 21
        },
        {
          "id": "unit-1-p06",
          "codeId": "P06",
          "fileName": "P06_Student_Grade_Validator.py",
          "originalPath": "Unit No.1/P06_. Write a Python program to accept a student's percentage and display the appropriate grade using `if-elif-else` statements. Also validate that the percentage is between 0 and 100.",
          "title": "Student Grade Validator (if-elif-else)",
          "description": "Write a Python program to accept a student's percentage and display the appropriate grade using `if-elif-else` statements. Also validate that the percentage is between 0 and 100",
          "code": "percentage = float(input(\"Enter percentage: \"))\n\nif percentage < 0 or percentage > 100:\n    print(\"Invalid Percentage\")\n\nelif percentage >= 90:\n    print(\"Grade A\")\n\nelif percentage >= 80:\n    print(\"Grade B\")\n\nelif percentage >= 70:\n    print(\"Grade C\")\n\nelif percentage >= 60:\n    print(\"Grade D\")\n\nelif percentage >= 40:\n    print(\"Grade E\")\n\nelse:\n    print(\"Fail\")",
          "sampleInputs": [
            "84.5"
          ],
          "output": "Enter percentage: 84.5\nGrade B",
          "lines": 22
        },
        {
          "id": "unit-1-p07",
          "codeId": "P07",
          "fileName": "P07_Largest_Smallest_Three_Numbers.py",
          "originalPath": "Unit No.1/P07_Write a Python program to accept three numbers and determine the largest and smallest number using decision-making statements.",
          "title": "Largest & Smallest of Three Numbers",
          "description": "Write a Python program to accept three numbers and determine the largest and smallest number using decision-making statements",
          "code": "a = int(input(\"Enter first number: \"))\nb = int(input(\"Enter second number: \"))\nc = int(input(\"Enter third number: \"))\n\nif a >= b and a >= c:\n    largest = a\nelif b >= a and b >= c:\n    largest = b\nelse:\n    largest = c\n\nif a <= b and a <= c:\n    smallest = a\nelif b <= a and b <= c:\n    smallest = b\nelse:\n    smallest = c\n\nprint(\"Largest number =\", largest)\nprint(\"Smallest number =\", smallest)",
          "sampleInputs": [
            "42",
            "17",
            "89"
          ],
          "output": "Enter first number: 42\nEnter second number: 17\nEnter third number: 89\nLargest number = 89\nSmallest number = 17",
          "lines": 20
        },
        {
          "id": "unit-1-p08",
          "codeId": "P08",
          "fileName": "P08_Triangle_Validity_Classification.py",
          "originalPath": "Unit No.1/P08_Write a Python program to accept three sides of a triangle, determine whether they form a valid triangle, and if valid, classify it as Equilateral, Isosceles, or Scalene.",
          "title": "Triangle Validity & Classification",
          "description": "Write a Python program to accept three sides of a triangle, determine whether they form a valid triangle, and if valid, classify it as Equilateral, Isosceles, or Scalene",
          "code": "a = float(input(\"Enter first side: \"))\nb = float(input(\"Enter second side: \"))\nc = float(input(\"Enter third side: \"))\n\nif a + b > c and a + c > b and b + c > a:\n\n    if a == b and b == c:\n        print(\"Equilateral Triangle\")\n\n    elif a == b or b == c or a == c:\n        print(\"Isosceles Triangle\")\n\n    else:\n        print(\"Scalene Triangle\")\n\nelse:\n    print(\"Invalid Triangle\")",
          "sampleInputs": [
            "5",
            "5",
            "8"
          ],
          "output": "Enter first side: 5\nEnter second side: 5\nEnter third side: 8\nIsosceles Triangle",
          "lines": 17
        },
        {
          "id": "unit-1-p09",
          "codeId": "P09",
          "fileName": "P09_Leap_Year_Checker.py",
          "originalPath": "Unit No.1/P09_Write a Python program to accept a year and determine whether it is a leap year using relational and logical operators.",
          "title": "Leap Year Checker",
          "description": "Write a Python program to accept a year and determine whether it is a leap year using relational and logical operators",
          "code": "year = int(input(\"Enter a year: \"))\n\nif (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0):\n    print(\"Leap Year\")\nelse:\n    print(\"Not a Leap Year\")",
          "sampleInputs": [
            "2024"
          ],
          "output": "Enter a year: 2024\nLeap Year",
          "lines": 6
        },
        {
          "id": "unit-1-p10",
          "codeId": "P10",
          "fileName": "P10_Number_Sign_Parity_Analyzer.py",
          "originalPath": "Unit No.1/P10_Write a Python program to accept an integer and determine whether it is positive, negative, even, odd, or zero.",
          "title": "Number Sign & Parity Analyzer",
          "description": "Write a Python program to accept an integer and determine whether it is positive, negative, even, odd, or zero",
          "code": "num = int(input(\"Enter an integer: \"))\n\nif num == 0:\n    print(\"Number is Zero\")\n\nelif num > 0:\n    print(\"Number is Positive\")\n\n    if num % 2 == 0:\n        print(\"Number is Even\")\n    else:\n        print(\"Number is Odd\")\n\nelse:\n    print(\"Number is Negative\")\n\n    if num % 2 == 0:\n        print(\"Number is Even\")\n    else:\n        print(\"Number is Odd\")",
          "sampleInputs": [
            "28"
          ],
          "output": "Enter an integer: 28\nNumber is Positive\nNumber is Even",
          "lines": 20
        },
        {
          "id": "unit-1-p11",
          "codeId": "P11",
          "fileName": "P11_Loan_Eligibility_Checker.py",
          "originalPath": "Unit No.1/P11_Write a Python program to accept a person's age, monthly income, and credit score and determine whether the person is eligible for a loan based on specified conditions",
          "title": "Loan Eligibility Checker",
          "description": "Write a Python program to accept a person's age, monthly income, and credit score and determine whether the person is eligible for a loan based on specified conditions",
          "code": "age = int(input(\"Enter your age: \"))\nincome = float(input(\"Enter monthly income: \"))\ncredit = int(input(\"Enter credit score: \"))\n\nif age >= 21 and income >= 25000 and credit >= 700:\n    print(\"Eligible for Loan\")\nelse:\n    print(\"Not Eligible for Loan\")",
          "sampleInputs": [
            "27",
            "55000",
            "760"
          ],
          "output": "Enter your age: 27\nEnter monthly income: 55000\nEnter credit score: 760\nEligible for Loan",
          "lines": 8
        },
        {
          "id": "unit-1-p12",
          "codeId": "P12",
          "fileName": "P12_Admission_Eligibility_Checker.py",
          "originalPath": "Unit No.1/P12_. Write a Python program to accept marks obtained in Mathematics, Physics, and Chemistry and determine whether a student is eligible for admission based on subject-wise and overall percentage requirements.",
          "title": "PCM Admission Eligibility Checker",
          "description": "Write a Python program to accept marks obtained in Mathematics, Physics, and Chemistry and determine whether a student is eligible for admission based on subject-wise and overall percentage requirements",
          "code": "maths = float(input(\"Enter Mathematics marks: \"))\nphysics = float(input(\"Enter Physics marks: \"))\nchemistry = float(input(\"Enter Chemistry marks: \"))\n\naverage = (maths + physics + chemistry) / 3\n\nif (maths >= 50 and physics >= 50 and\n    chemistry >= 50 and average >= 60):\n\n    print(\"Eligible for Admission\")\nelse:\n    print(\"Not Eligible for Admission\")\n\nprint(\"Overall Percentage =\", average)",
          "sampleInputs": [
            "82",
            "78",
            "74"
          ],
          "output": "Enter Mathematics marks: 82\nEnter Physics marks: 78\nEnter Chemistry marks: 74\nEligible for Admission\nOverall Percentage = 78.0",
          "lines": 14
        },
        {
          "id": "unit-1-p13",
          "codeId": "P13",
          "fileName": "P13_ATM_Withdrawal_Simulator.py",
          "originalPath": "Unit No.1/P13_Write a Python program to simulate an ATM withdrawal by accepting a PIN, account balance, and withdrawal amount. Validate the transaction and display an appropriate message.",
          "title": "ATM Withdrawal Simulator",
          "description": "Write a Python program to simulate an ATM withdrawal by accepting a PIN, account balance, and withdrawal amount. Validate the transaction and display an appropriate message",
          "code": "correct_pin = 1234\nbalance = 10000\n\npin = int(input(\"Enter ATM PIN: \"))\n\nif pin == correct_pin:\n\n    amount = float(input(\"Enter withdrawal amount: \"))\n\n    if amount <= 0:\n        print(\"Invalid Amount\")\n\n    elif amount > balance:\n        print(\"Insufficient Balance\")\n\n    else:\n        balance = balance - amount\n        print(\"Withdrawal Successful\")\n        print(\"Remaining Balance =\", balance)\n\nelse:\n    print(\"Incorrect PIN\")",
          "sampleInputs": [
            "1234",
            "3500"
          ],
          "output": "Enter ATM PIN: 1234\nEnter withdrawal amount: 3500\nWithdrawal Successful\nRemaining Balance = 6500.0",
          "lines": 22
        },
        {
          "id": "unit-1-p14",
          "codeId": "P14",
          "fileName": "P14_Income_Tax_Slab_Calculator.py",
          "originalPath": "Unit No.1/P14_. Write a Python program to accept a person's annual income and calculate the tax payable according to different income slabs.",
          "title": "Annual Income Tax Slab Calculator",
          "description": "Write a Python program to accept a person's annual income and calculate the tax payable according to different income slabs",
          "code": "income = float(input(\"Enter annual income: \"))\n\nif income <= 250000:\n    tax = 0\n\nelif income <= 500000:\n    tax = (income - 250000) * 5 / 100\n\nelif income <= 1000000:\n    tax = (250000 * 5 / 100) + (income - 500000) * 20 / 100\n\nelse:\n    tax = (250000 * 5 / 100) + (500000 * 20 / 100) + (income - 1000000) * 30 / 100\n\nprint(\"Annual Income =\", income)\nprint(\"Tax Payable =\", tax)",
          "sampleInputs": [
            "850000"
          ],
          "output": "Enter annual income: 850000\nAnnual Income = 850000.0\nTax Payable = 82500.0",
          "lines": 16
        },
        {
          "id": "unit-1-p15",
          "codeId": "P15",
          "fileName": "P15_Mobile_Data_Bill_Calculator.py",
          "originalPath": "Unit No.1/P15_Write a Python program to accept monthly mobile data usage in GB and calculate the total bill according to specified usage slabs.",
          "title": "Mobile Data Usage Bill Calculator",
          "description": "Write a Python program to accept monthly mobile data usage in GB and calculate the total bill according to specified usage slabs",
          "code": "usage = float(input(\"Enter monthly data usage in GB: \"))\n\nif usage < 0:\n    print(\"Invalid Usage\")\n\nelif usage <= 2:\n    bill = 100\n\nelif usage <= 5:\n    bill = 100 + (usage - 2) * 50\n\nelse:\n    bill = 100 + (3 * 50) + (usage - 5) * 30\n\nif usage >= 0:\n    print(\"Total Mobile Bill = Rs.\", bill)",
          "sampleInputs": [
            "12"
          ],
          "output": "Enter monthly data usage in GB: 12\nTotal Mobile Bill = Rs. 460.0",
          "lines": 16
        },
        {
          "id": "unit-1-p16",
          "codeId": "P16",
          "fileName": "P16_Reverse_Digits_While_Loop.py",
          "originalPath": "Unit No.1/P16_. Write a Python program to accept an integer and reverse its digits using a `while` loop.",
          "title": "Reverse Digits Using While Loop",
          "description": "Write a Python program to accept an integer and reverse its digits using a `while` loop",
          "code": "num = int(input(\"Enter an integer: \"))\n\ntemp = abs(num)\nreverse = 0\n\nwhile temp > 0:\n    digit = temp % 10\n    reverse = reverse * 10 + digit\n    temp = temp // 10\n\nif num < 0:\n    reverse = -reverse\n\nprint(\"Reverse =\", reverse)",
          "sampleInputs": [
            "45829"
          ],
          "output": "Enter an integer: 45829\nReverse = 92854",
          "lines": 14
        },
        {
          "id": "unit-1-p17",
          "codeId": "P17",
          "fileName": "P17_Palindrome_Number_Checker.py",
          "originalPath": "Unit No.1/P17_Write a Python program to accept an integer and determine whether it is a palindrome using a `while` loop.",
          "title": "Palindrome Number Checker",
          "description": "Write a Python program to accept an integer and determine whether it is a palindrome using a `while` loop",
          "code": "num = int(input(\"Enter an integer: \"))\n\ntemp = num\nreverse = 0\n\nif num >= 0:\n    while temp > 0:\n        digit = temp % 10\n        reverse = reverse * 10 + digit\n        temp = temp // 10\n\n    if num == reverse:\n        print(\"Palindrome Number\")\n    else:\n        print(\"Not a Palindrome Number\")\nelse:\n    print(\"Not a Palindrome Number\")",
          "sampleInputs": [
            "12321"
          ],
          "output": "Enter an integer: 12321\nPalindrome Number",
          "lines": 17
        },
        {
          "id": "unit-1-p18",
          "codeId": "P18",
          "fileName": "P18_Sum_Product_Of_Digits.py",
          "originalPath": "Unit No.1/P18_Write a Python program to accept an integer and calculate the sum and product of all its digits using a `while` loop.",
          "title": "Sum & Product of Digits",
          "description": "Write a Python program to accept an integer and calculate the sum and product of all its digits using a `while` loop",
          "code": "num = int(input(\"Enter an integer: \"))\n\ntemp = abs(num)\nsum = 0\nproduct = 1\n\nif temp == 0:\n    product = 0\n\nwhile temp > 0:\n    digit = temp % 10\n    sum = sum + digit\n    product = product * digit\n    temp = temp // 10\n\nprint(\"Sum of Digits =\", sum)\nprint(\"Product of Digits =\", product)",
          "sampleInputs": [
            "2465"
          ],
          "output": "Enter an integer: 2465\nSum of Digits = 17\nProduct of Digits = 240",
          "lines": 17
        },
        {
          "id": "unit-1-p19",
          "codeId": "P19",
          "fileName": "P19_Digit_Count_Min_Max.py",
          "originalPath": "Unit No.1/P19_. Write a Python program to accept an integer and find the number of digits, largest digit, and smallest digit using a `while` loop.",
          "title": "Digit Count, Largest & Smallest Digit",
          "description": "Write a Python program to accept an integer and find the number of digits, largest digit, and smallest digit using a `while` loop",
          "code": "num = int(input(\"Enter an integer: \"))\n\ntemp = abs(num)\n\ncount = 0\nlargest = 0\nsmallest = 9\n\nif temp == 0:\n    count = 1\n    largest = 0\n    smallest = 0\n\nwhile temp > 0:\n    digit = temp % 10\n\n    count = count + 1\n\n    if digit > largest:\n        largest = digit\n\n    if digit < smallest:\n        smallest = digit\n\n    temp = temp // 10\n\nprint(\"Number of Digits =\", count)\nprint(\"Largest Digit =\", largest)\nprint(\"Smallest Digit =\", smallest)",
          "sampleInputs": [
            "59283"
          ],
          "output": "Enter an integer: 59283\nNumber of Digits = 5\nLargest Digit = 9\nSmallest Digit = 2",
          "lines": 29
        },
        {
          "id": "unit-1-p20",
          "codeId": "P20",
          "fileName": "P20_Armstrong_Number_Checker.py",
          "originalPath": "Unit No.1/P20_Write a Python program to accept an integer and determine whether it is an Armstrong number.",
          "title": "Armstrong Number Checker",
          "description": "Write a Python program to accept an integer and determine whether it is an Armstrong number",
          "code": "num = int(input(\"Enter an integer: \"))\n\nif num < 0:\n    print(\"Not an Armstrong Number\")\n\nelse:\n    temp = num\n    digits = len(str(num))\n    total = 0\n\n    while temp > 0:\n        digit = temp % 10\n        total = total + digit ** digits\n        temp = temp // 10\n\n    if total == num:\n        print(\"Armstrong Number\")\n    else:\n        print(\"Not an Armstrong Number\")",
          "sampleInputs": [
            "153"
          ],
          "output": "Enter an integer: 153\nArmstrong Number",
          "lines": 19
        },
        {
          "id": "unit-1-p21",
          "codeId": "P21",
          "fileName": "P21_Number_Guessing_Game.py",
          "originalPath": "Unit No.1/P21_Write a Python program to implement a number guessing game in which the user repeatedly enters guesses until the correct number is found. Display whether each guess is too high or too low.",
          "title": "Number Guessing Game",
          "description": "Write a Python program to implement a number guessing game in which the user repeatedly enters guesses until the correct number is found. Display whether each guess is too high or too low",
          "code": "secret = 25\n\nwhile True:\n    guess = int(input(\"Guess the number: \"))\n\n    if guess == secret:\n        print(\"Congratulations! Correct Guess\")\n        break\n\n    elif guess > secret:\n        print(\"Too High! Try Again\")\n\n    else:\n        print(\"Too Low! Try Again\")",
          "sampleInputs": [
            "15",
            "30",
            "25"
          ],
          "output": "Guess the number: 15\nToo Low! Try Again\nGuess the number: 30\nToo High! Try Again\nGuess the number: 25\nCongratulations! Correct Guess",
          "lines": 14
        },
        {
          "id": "unit-1-p22",
          "codeId": "P22",
          "fileName": "P22_Prime_Number_Checker.py",
          "originalPath": "Unit No.1/P22_Write a Python program to accept an integer and determine whether it is a prime number using a `for` loop.",
          "title": "Prime Number Checker (for loop)",
          "description": "Write a Python program to accept an integer and determine whether it is a prime number using a `for` loop",
          "code": "num = int(input(\"Enter an integer: \"))\n\ncount = 0\n\nif num > 1:\n    for i in range(1, num + 1):\n        if num % i == 0:\n            count = count + 1\n\n    if count == 2:\n        print(\"Prime Number\")\n    else:\n        print(\"Not a Prime Number\")\n\nelse:\n    print(\"Not a Prime Number\")",
          "sampleInputs": [
            "29"
          ],
          "output": "Enter an integer: 29\nPrime Number",
          "lines": 16
        },
        {
          "id": "unit-1-p23",
          "codeId": "P23",
          "fileName": "P23_Prime_Numbers_In_Range.py",
          "originalPath": "Unit No.1/P23_Write a Python program to accept two integers representing a range and display all prime numbers within that range. Also display the total number of prime numbers found.",
          "title": "Prime Numbers in a Range",
          "description": "Write a Python program to accept two integers representing a range and display all prime numbers within that range. Also display the total number of prime numbers found",
          "code": "start = int(input(\"Enter starting number: \"))\nend = int(input(\"Enter ending number: \"))\n\ncount = 0\n\nprint(\"Prime Numbers:\")\n\nfor num in range(start, end + 1):\n\n    if num > 1:\n        prime = True\n\n        for i in range(2, num):\n            if num % i == 0:\n                prime = False\n                break\n\n        if prime:\n            print(num)\n            count = count + 1\n\nprint(\"Total Prime Numbers =\", count)",
          "sampleInputs": [
            "10",
            "30"
          ],
          "output": "Enter starting number: 10\nEnter ending number: 30\nPrime Numbers:\n11\n13\n17\n19\n23\n29\nTotal Prime Numbers = 6",
          "lines": 22
        },
        {
          "id": "unit-1-p24",
          "codeId": "P24",
          "fileName": "P24_Fibonacci_Series_And_Sum.py",
          "originalPath": "Unit No.1/P24_Write a Python program to accept the number of terms and generate the Fibonacci series using a `for` loop. Also calculate the sum of the generated terms.",
          "title": "Fibonacci Series & Sum",
          "description": "Write a Python program to accept the number of terms and generate the Fibonacci series using a `for` loop. Also calculate the sum of the generated terms",
          "code": "n = int(input(\"Enter number of terms: \"))\n\na = 0\nb = 1\ntotal = 0\n\nprint(\"Fibonacci Series:\")\n\nfor i in range(n):\n    print(a, end=\" \")\n\n    total = total + a\n\n    c = a + b\n    a = b\n    b = c\n\nprint(\"\\nSum of Series =\", total)",
          "sampleInputs": [
            "8"
          ],
          "output": "Enter number of terms: 8\nFibonacci Series:\n0 1 1 2 3 5 8 13 \nSum of Series = 33",
          "lines": 18
        },
        {
          "id": "unit-1-p25",
          "codeId": "P25",
          "fileName": "P25_Factors_Of_Integer.py",
          "originalPath": "Unit No.1/P25_Write a Python program to accept an integer and display all its factors. Also display the total number of factors.",
          "title": "Factors of an Integer",
          "description": "Write a Python program to accept an integer and display all its factors. Also display the total number of factors",
          "code": "num = int(input(\"Enter an integer: \"))\n\ncount = 0\n\nif num <= 0:\n    print(\"Enter a positive integer\")\n\nelse:\n    print(\"Factors are:\")\n\n    for i in range(1, num + 1):\n        if num % i == 0:\n            print(i)\n            count = count + 1\n\n    print(\"Total Factors =\", count)",
          "sampleInputs": [
            "24"
          ],
          "output": "Enter an integer: 24\nFactors are:\n1\n2\n3\n4\n6\n8\n12\n24\nTotal Factors = 8",
          "lines": 16
        },
        {
          "id": "unit-1-p26",
          "codeId": "P26",
          "fileName": "P26_GCD_And_LCM_Calculator.py",
          "originalPath": "Unit No.1/P26_Write a Python program to accept two positive integers and calculate their GCD and LCM using iterative statements.",
          "title": "GCD & LCM Calculator",
          "description": "Write a Python program to accept two positive integers and calculate their GCD and LCM using iterative statements",
          "code": "a = int(input(\"Enter first positive integer: \"))\nb = int(input(\"Enter second positive integer: \"))\n\nif a <= 0 or b <= 0:\n    print(\"Enter positive integers\")\n\nelse:\n    x = a\n    y = b\n\n    while y != 0:\n        temp = y\n        y = x % y\n        x = temp\n\n    gcd = x\n    lcm = (a * b) // gcd\n\n    print(\"GCD =\", gcd)\n    print(\"LCM =\", lcm)",
          "sampleInputs": [
            "24",
            "36"
          ],
          "output": "Enter first positive integer: 24\nEnter second positive integer: 36\nGCD = 12\nLCM = 72",
          "lines": 20
        },
        {
          "id": "unit-1-p27",
          "codeId": "P27",
          "fileName": "P27_Multiplication_Tables_1_to_10.py",
          "originalPath": "Unit No.1/P27_Write a Python program using nested `for` loops to display multiplication tables from 1 to 10 in a structured tabular format.",
          "title": "Multiplication Tables (1 to 10)",
          "description": "Write a Python program using nested `for` loops to display multiplication tables from 1 to 10 in a structured tabular format",
          "code": "for i in range(1, 11):\n\n    print(\"\\nMultiplication Table of\", i)\n\n    for j in range(1, 11):\n        print(i, \"x\", j, \"=\", i * j)",
          "sampleInputs": [],
          "output": "\nMultiplication Table of 1\n1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n1 x 4 = 4\n1 x 5 = 5\n1 x 6 = 6\n1 x 7 = 7\n1 x 8 = 8\n1 x 9 = 9\n1 x 10 = 10\n\nMultiplication Table of 2\n2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n2 x 4 = 8\n2 x 5 = 10\n2 x 6 = 12\n2 x 7 = 14\n2 x 8 = 16\n2 x 9 = 18\n2 x 10 = 20\n\nMultiplication Table of 3\n3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30\n\nMultiplication Table of 4\n4 x 1 = 4\n4 x 2 = 8\n4 x 3 = 12\n4 x 4 = 16\n4 x 5 = 20\n4 x 6 = 24\n4 x 7 = 28\n4 x 8 = 32\n4 x 9 = 36\n4 x 10 = 40\n\nMultiplication Table of 5\n5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50\n\nMultiplication Table of 6\n6 x 1 = 6\n6 x 2 = 12\n6 x 3 = 18\n6 x 4 = 24\n6 x 5 = 30\n6 x 6 = 36\n6 x 7 = 42\n6 x 8 = 48\n6 x 9 = 54\n6 x 10 = 60\n\nMultiplication Table of 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70\n\nMultiplication Table of 8\n8 x 1 = 8\n8 x 2 = 16\n8 x 3 = 24\n8 x 4 = 32\n8 x 5 = 40\n8 x 6 = 48\n8 x 7 = 56\n8 x 8 = 64\n8 x 9 = 72\n8 x 10 = 80\n\nMultiplication Table of 9\n9 x 1 = 9\n9 x 2 = 18\n9 x 3 = 27\n9 x 4 = 36\n9 x 5 = 45\n9 x 6 = 54\n9 x 7 = 63\n9 x 8 = 72\n9 x 9 = 81\n9 x 10 = 90\n\nMultiplication Table of 10\n10 x 1 = 10\n10 x 2 = 20\n10 x 3 = 30\n10 x 4 = 40\n10 x 5 = 50\n10 x 6 = 60\n10 x 7 = 70\n10 x 8 = 80\n10 x 9 = 90\n10 x 10 = 100",
          "lines": 6
        },
        {
          "id": "unit-1-p28",
          "codeId": "P28",
          "fileName": "P28_Number_Pattern_Generator.py",
          "originalPath": "Unit No.1/P28_Write a Python program using nested loops to generate a number pattern for `n` rows, where `n` is entered by the user.",
          "title": "Number Pattern Generator (Nested Loops)",
          "description": "Write a Python program using nested loops to generate a number pattern for `n` rows, where `n` is entered by the user",
          "code": "n = int(input(\"Enter number of rows: \"))\n\nfor i in range(1, n + 1):\n\n    for j in range(1, i + 1):\n        print(j, end=\" \")\n\n    print()",
          "sampleInputs": [
            "5"
          ],
          "output": "Enter number of rows: 5\n1 \n1 2 \n1 2 3 \n1 2 3 4 \n1 2 3 4 5",
          "lines": 8
        },
        {
          "id": "unit-1-p29",
          "codeId": "P29",
          "fileName": "P29_Menu_Driven_Math_App.py",
          "originalPath": "Unit No.1/P29_Write a Python program to create a menu-driven mathematical application with options to check Prime, Palindrome, Armstrong, Factorial, Fibonacci Series, and Exit. The menu should be displayed repeatedly until the user selects Exit.",
          "title": "Menu-Driven Mathematical Application",
          "description": "Write a Python program to create a menu-driven mathematical application with options to check Prime, Palindrome, Armstrong, Factorial, Fibonacci Series, and Exit. The menu should be displayed repeatedly until the user selects Exit",
          "code": "while True:\n\n    print(\"\\n----- MATHEMATICAL MENU -----\")\n    print(\"1. Check Prime\")\n    print(\"2. Check Palindrome\")\n    print(\"3. Check Armstrong\")\n    print(\"4. Factorial\")\n    print(\"5. Fibonacci Series\")\n    print(\"6. Exit\")\n\n    choice = int(input(\"Enter your choice: \"))\n\n    if choice == 1:\n\n        num = int(input(\"Enter number: \"))\n        prime = True\n\n        if num <= 1:\n            prime = False\n\n        else:\n            for i in range(2, num):\n                if num % i == 0:\n                    prime = False\n                    break\n\n        if prime:\n            print(\"Prime Number\")\n        else:\n            print(\"Not a Prime Number\")\n\n    elif choice == 2:\n\n        num = int(input(\"Enter number: \"))\n        temp = num\n        reverse = 0\n\n        if num >= 0:\n            while temp > 0:\n                digit = temp % 10\n                reverse = reverse * 10 + digit\n                temp = temp // 10\n\n            if num == reverse:\n                print(\"Palindrome Number\")\n            else:\n                print(\"Not a Palindrome\")\n\n        else:\n            print(\"Not a Palindrome\")\n\n    elif choice == 3:\n\n        num = int(input(\"Enter number: \"))\n\n        if num < 0:\n            print(\"Not an Armstrong Number\")\n\n        else:\n            temp = num\n            digits = len(str(num))\n            total = 0\n\n            while temp > 0:\n                digit = temp % 10\n                total = total + digit ** digits\n                temp = temp // 10\n\n            if total == num:\n                print(\"Armstrong Number\")\n            else:\n                print(\"Not an Armstrong Number\")\n\n    elif choice == 4:\n\n        num = int(input(\"Enter number: \"))\n\n        if num < 0:\n            print(\"Factorial is not defined for negative numbers\")\n\n        else:\n            fact = 1\n\n            for i in range(1, num + 1):\n                fact = fact * i\n\n            print(\"Factorial =\", fact)\n\n    elif choice == 5:\n\n        n = int(input(\"Enter number of terms: \"))\n\n        a = 0\n        b = 1\n\n        if n < 0:\n            print(\"Enter a non-negative number\")\n\n        else:\n            print(\"Fibonacci Series:\")\n\n            for i in range(n):\n                print(a, end=\" \")\n                c = a + b\n                a = b\n                b = c\n\n            print()\n\n    elif choice == 6:\n\n        print(\"Thank You!\")\n        break\n\n    else:\n        print(\"Invalid Choice\")",
          "sampleInputs": [
            "1",
            "17",
            "3",
            "153",
            "4",
            "5",
            "6"
          ],
          "output": "\n----- MATHEMATICAL MENU -----\n1. Check Prime\n2. Check Palindrome\n3. Check Armstrong\n4. Factorial\n5. Fibonacci Series\n6. Exit\nEnter your choice: 1\nEnter number: 17\nPrime Number\n\n----- MATHEMATICAL MENU -----\n1. Check Prime\n2. Check Palindrome\n3. Check Armstrong\n4. Factorial\n5. Fibonacci Series\n6. Exit\nEnter your choice: 3\nEnter number: 153\nArmstrong Number\n\n----- MATHEMATICAL MENU -----\n1. Check Prime\n2. Check Palindrome\n3. Check Armstrong\n4. Factorial\n5. Fibonacci Series\n6. Exit\nEnter your choice: 4\nEnter number: 5\nFactorial = 120\n\n----- MATHEMATICAL MENU -----\n1. Check Prime\n2. Check Palindrome\n3. Check Armstrong\n4. Factorial\n5. Fibonacci Series\n6. Exit\nEnter your choice: 6\nThank You!",
          "lines": 116
        },
        {
          "id": "unit-1-p30",
          "codeId": "P30",
          "fileName": "P30_Class_Marks_Statistics.py",
          "originalPath": "Unit No.1/P30_Write a Python program to accept the marks of N students and calculate the class average, highest marks, lowest marks, number of passed and failed students, and number of students scoring above 75%.",
          "title": "Class Marks Statistics & Pass/Fail Report",
          "description": "Write a Python program to accept the marks of N students and calculate the class average, highest marks, lowest marks, number of passed and failed students, and number of students scoring above 75%",
          "code": "n = int(input(\"Enter number of students: \"))\n\nif n <= 0:\n    print(\"Invalid number of students\")\n\nelse:\n    total = 0\n    highest = -1\n    lowest = 101\n\n    passed = 0\n    failed = 0\n    above75 = 0\n\n    for i in range(1, n + 1):\n\n        marks = float(input(\"Enter marks of student: \"))\n\n        total = total + marks\n\n        if marks > highest:\n            highest = marks\n\n        if marks < lowest:\n            lowest = marks\n\n        if marks >= 40:\n            passed = passed + 1\n        else:\n            failed = failed + 1\n\n        if marks > 75:\n            above75 = above75 + 1\n\n    average = total / n\n\n    print(\"\\n----- CLASS RESULT -----\")\n    print(\"Class Average =\", average)\n    print(\"Highest Marks =\", highest)\n    print(\"Lowest Marks =\", lowest)\n    print(\"Number of Passed Students =\", passed)\n    print(\"Number of Failed Students =\", failed)\n    print(\"Students Scoring Above 75% =\", above75)",
          "sampleInputs": [
            "4",
            "88",
            "62",
            "91",
            "35"
          ],
          "output": "Enter number of students: 4\nEnter marks of student: 88\nEnter marks of student: 62\nEnter marks of student: 91\nEnter marks of student: 35\n\n----- CLASS RESULT -----\nClass Average = 69.0\nHighest Marks = 91.0\nLowest Marks = 35.0\nNumber of Passed Students = 3\nNumber of Failed Students = 1\nStudents Scoring Above 75% = 2",
          "lines": 43
        }
      ]
    },
    {
      "id": "unit-2",
      "unitNumber": 2,
      "folderName": "Unit 2 - Functions and Modular Programming",
      "shortTitle": "Unit 2: Functions & Modules",
      "title": "Unit 2: Functions and Modular Programming",
      "description": "User-defined functions, *args/**kwargs, recursion, variable scope, lambdas, modules, and packages.",
      "count": 5,
      "programs": [
        {
          "id": "unit-2-p01",
          "codeId": "P01",
          "fileName": "P01_Arithmetic_User_Defined_Functions.py",
          "originalPath": "Unit No. 2/P01_Write a Python program to perform arithmetic operations using user-defined functions..py",
          "title": "Arithmetic Operations with Functions",
          "description": "Write a Python program to perform arithmetic operations using user-defined functions",
          "code": "def add(a, b, operation=\"Addition\"):\n    return a + b\n\ndef subtract(a, b):\n    return a - b\n\ndef multiply(a, b):\n    return a * b\n\ndef divide(a, b):\n    return a / b\n\n# Positional arguments\nprint(\"Addition:\", add(10, 5))\n\n# Keyword arguments\nprint(\"Subtraction:\", subtract(a=10, b=5))\n\nprint(\"Multiplication:\", multiply(10, 5))\n\nprint(\"Division:\", divide(10, 5))",
          "sampleInputs": [],
          "output": "Addition: 15\nSubtraction: 5\nMultiplication: 50\nDivision: 2.0",
          "lines": 21
        },
        {
          "id": "unit-2-p02",
          "codeId": "P02",
          "fileName": "P02_Student_Marks_Args_Kwargs.py",
          "originalPath": "Unit No. 2/P_02 Write a Python program to calculate the total marks, average marks and highest marks of a student.py",
          "title": "Student Marks (*args & **kwargs)",
          "description": "Write a Python program to calculate the total marks, average marks and highest marks of a student",
          "code": "def calculate_marks(*marks):\n    total = sum(marks)\n    average = total / len(marks)\n    highest = max(marks)\n    return total, average, highest\n\ndef student_details(**details):\n    for key, value in details.items():\n        print(key, \":\", value)\n\nname = input(\"Enter student name: \")\nroll = input(\"Enter roll number: \")\nstudent_class = input(\"Enter class: \")\n\nn = int(input(\"Enter number of subjects: \"))\nmarks = []\n\nfor i in range(n):\n    mark = float(input(\"Enter marks: \"))\n    marks.append(mark)\n\ntotal, average, highest = calculate_marks(*marks)\n\nprint(\"\\nStudent Information:\")\nstudent_details(Name=name, Roll_Number=roll,\n                Class=student_class)\n\nprint(\"\\nStudent Result\")\nprint(f\"Total Marks: {total}\")\nprint(f\"Average Marks: {average}\")\nprint(f\"Highest Marks: {highest}\")",
          "sampleInputs": [
            "Rahul",
            "101",
            "MCA",
            "3",
            "80",
            "90",
            "70"
          ],
          "output": "Enter student name: Rahul\nEnter roll number: 101\nEnter class: MCA\nEnter number of subjects: 3\nEnter marks: 80\nEnter marks: 90\nEnter marks: 70\n\nStudent Information:\nName : Rahul\nRoll_Number : 101\nClass : MCA\n\nStudent Result\nTotal Marks: 240.0\nAverage Marks: 80.0\nHighest Marks: 90.0",
          "lines": 31
        },
        {
          "id": "unit-2-p03",
          "codeId": "P03",
          "fileName": "P03_Recursive_Factorial_Fibonacci.py",
          "originalPath": "Unit No. 2/P_03 Write a Python program to perform the following operations using recursive functions.py",
          "title": "Recursive Factorial & Fibonacci",
          "description": "Write a Python program to perform the following operations using recursive functions",
          "code": "def factorial(n):\n    if n == 0 or n == 1:\n        return 1\n    else:\n        return n * factorial(n - 1)\n\ndef fibonacci(n):\n    if n <= 1:\n        return n\n    else:\n        return fibonacci(n - 1) + fibonacci(n - 2)\n\nnum = int(input(\"Enter a number: \"))\n\nprint(\"Factorial:\", factorial(num))\n\nterms = int(input(\"Enter number of Fibonacci terms: \"))\n\nprint(\"Fibonacci Series:\")\nfor i in range(terms):\n    print(fibonacci(i), end=\" \")",
          "sampleInputs": [
            "5",
            "7"
          ],
          "output": "Enter a number: 5\nFactorial: 120\nEnter number of Fibonacci terms: 7\nFibonacci Series:\n0 1 1 2 3 5 8",
          "lines": 21
        },
        {
          "id": "unit-2-p04",
          "codeId": "P04",
          "fileName": "P04_Variable_Scope_And_Lambdas.py",
          "originalPath": "Unit No. 2/P_04 Write a Python program to demonstrate scope and lifetime of variables.py",
          "title": "Variable Scope, Lifetime & Lambdas",
          "description": "Write a Python program to demonstrate scope and lifetime of variables",
          "code": "# Global variable\nx = 100\n\ndef display():\n    # Local variable\n    y = 50\n    print(\"Global Variable:\", x)\n    print(\"Local Variable:\", y)\n\ndef change():\n    global x\n    x = 200\n    print(\"Modified Global Variable:\", x)\n\nprint(\"Before Function Call:\", x)\n\ndisplay()\nchange()\n\nprint(\"After Function Call:\", x)\n\n# Lambda functions\nsquare = lambda n: n * n\ncube = lambda n: n * n * n\nmaximum = lambda a, b: a if a > b else b\naddition = lambda a, b: a + b\n\nprint(\"Square:\", square(5))\nprint(\"Cube:\", cube(3))\nprint(\"Maximum:\", maximum(10, 20))\nprint(\"Addition:\", addition(10, 20))",
          "sampleInputs": [],
          "output": "Before Function Call: 100\nGlobal Variable: 100\nLocal Variable: 50\nModified Global Variable: 200\nAfter Function Call: 200\nSquare: 25\nCube: 27\nMaximum: 20\nAddition: 30",
          "lines": 31
        },
        {
          "id": "unit-2-p05",
          "codeId": "P05",
          "fileName": "P05_User_Defined_Modules_Packages.py",
          "originalPath": "Unit No. 2/P_05 Write a Python program to create and use user-defined modules and packages.py",
          "title": "User-Defined Modules & Packages",
          "description": "Write a Python program to create and use user-defined modules and packages",
          "code": "Project/\n│\n├── arithmetic.py\n├── main.py\n│\n└── student/\n    ├── __init__.py\n    ├── details.py\n    └── results.py\n\n   #arithmetic.py\ndef addition(a, b):\n    return a + b\n\ndef subtraction(a, b):\n    return a - b\n\ndef multiplication(a, b):\n    return a * b\n\ndef division(a, b):\n    return a / b\n\n#student/details.py\ndef student_details():\n    print(\"Student Name: Rahul\")\n    print(\"Course: MCA\")\n\n#student/results.py\ndef student_result():\n    print(\"Total Marks: 450\")\n    print(\"Percentage: 90%\")\n\n#student/init.py\nfrom .details import student_details\nfrom .results import student_result\n\n#main.py\n\n# Import entire module\nimport arithmetic\n\nprint(\"Addition:\", arithmetic.addition(10, 5))\n\n# Import selected functions\nfrom arithmetic import subtraction, multiplication, division\n\nprint(\"Subtraction:\", subtraction(10, 5))\nprint(\"Multiplication:\", multiplication(10, 5))\nprint(\"Division:\", division(10, 5))\n\n# Import package functions\nfrom student import student_details, student_result\n\nstudent_details()\nstudent_result()",
          "sampleInputs": [],
          "output": "Addition: 15\nSubtraction: 5\nMultiplication: 50\nDivision: 2.0\nStudent Name: Rahul\nCourse: MCA\nTotal Marks: 450\nPercentage: 90%",
          "lines": 56
        }
      ]
    },
    {
      "id": "unit-3",
      "unitNumber": 3,
      "folderName": "Unit 3 - Strings and Python Collections",
      "shortTitle": "Unit 3: Strings & Collections",
      "title": "Unit 3: Strings & Python Collections",
      "description": "String manipulation, validation, lists, comprehensions, tuples, sets, and nested dictionaries.",
      "count": 5,
      "programs": [
        {
          "id": "unit-3-p01",
          "codeId": "P01",
          "fileName": "P01_Sentence_String_Operations.py",
          "originalPath": "Unit No.3/P_01 Write a Python program to accept a sentence from the user and perform the following operations.py",
          "title": "Sentence & String Operations",
          "description": "Write a Python program to accept a sentence from the user and perform the following operations",
          "code": "text = input(\"Enter a sentence: \")\n\nclean_text = text.strip()\n\nprint(\"Length:\", len(clean_text))\nprint(\"Uppercase:\", clean_text.upper())\nprint(\"Lowercase:\", clean_text.lower())\n\nold_word = input(\"Enter word to replace: \")\nnew_word = input(\"Enter new word: \")\n\nprint(\"After Replacement:\", clean_text.replace(old_word, new_word))\n\ncharacter = input(\"Enter character to count: \")\nprint(\"Character Count:\", clean_text.count(character))\n\nstart = input(\"Enter starting substring: \")\nend = input(\"Enter ending substring: \")\n\nprint(\"Starts With:\", clean_text.startswith(start))\nprint(\"Ends With:\", clean_text.endswith(end))\n\nprint(\"Concatenation:\", clean_text + \" Welcome\")\nprint(\"Repetition:\", clean_text * 2)\nprint(\"'Python' Present:\", \"Python\" in clean_text)",
          "sampleInputs": [
            "Python Programming is fun and Python is powerful",
            "Python",
            "Java",
            "p",
            "Python",
            "powerful"
          ],
          "output": "Enter a sentence: Python Programming is fun and Python is powerful\nLength: 48\nUppercase: PYTHON PROGRAMMING IS FUN AND PYTHON IS POWERFUL\nLowercase: python programming is fun and python is powerful\nEnter word to replace: Python\nEnter new word: Java\nAfter Replacement: Java Programming is fun and Java is powerful\nEnter character to count: p\nCharacter Count: 1\nEnter starting substring: Python\nEnter ending substring: powerful\nStarts With: True\nEnds With: True\nConcatenation: Python Programming is fun and Python is powerful Welcome\nRepetition: Python Programming is fun and Python is powerfulPython Programming is fun and Python is powerful\n'Python' Present: True",
          "lines": 25
        },
        {
          "id": "unit-3-p02",
          "codeId": "P02",
          "fileName": "P02_Student_Details_String_Slicing.py",
          "originalPath": "Unit No.3/P_02 Write a Python program to accept a student's full name, email address and mobile number.py",
          "title": "Student Name, Email & Mobile Parser",
          "description": "Write a Python program to accept a student's full name, email address and mobile number",
          "code": "name = input(\"Enter full name: \")\nemail = input(\"Enter email address: \")\nmobile = input(\"Enter mobile number: \")\n\n# Extract first and last name using slicing\nspace = name.find(\" \")\n\nfirst_name = name[:space]\nlast_name = name[space + 1:]\n\nprint(\"First Name:\", first_name)\nprint(\"Last Name:\", last_name)\n\n# Reverse name\nprint(\"Reversed Name:\", name[::-1])\n\n# Extract username and domain\nusername, domain = email.split(\"@\")\n\nprint(\"Email Username:\", username)\nprint(\"Email Domain:\", domain)\n\n# Extract last four digits\nprint(\"Last Four Digits:\", mobile[-4:])\n\n# Positive and negative indexing\nprint(\"First Character:\", name[0])\nprint(\"Last Character:\", name[-1])\n\n# String formatting\nprint(f\"Student Name: {name}\")\nprint(\"Email: {}\".format(email))\nprint(\"Mobile Number: %s\" % mobile)",
          "sampleInputs": [
            "Chinmay Mayane",
            "Mayanechinmay8@gmail.com",
            "9876543210"
          ],
          "output": "Enter full name: Chinmay Mayane\nEnter email address: Mayanechinmay8@gmail.com\nEnter mobile number: 9876543210\nFirst Name: Chinmay\nLast Name: Mayane\nReversed Name: enayaM yamnihC\nEmail Username: Mayanechinmay8\nEmail Domain: gmail.com\nLast Four Digits: 3210\nFirst Character: C\nLast Character: e\nStudent Name: Chinmay Mayane\nEmail: Mayanechinmay8@gmail.com\nMobile Number: 9876543210",
          "lines": 33
        },
        {
          "id": "unit-3-p03",
          "codeId": "P03",
          "fileName": "P03_List_Operations_Comprehensions.py",
          "originalPath": "Unit No.3/P_03 Write a Python program to perform the following operations on a list of integers.py",
          "title": "Integer List Operations & Comprehensions",
          "description": "Write a Python program to perform the following operations on a list of integers",
          "code": "n = int(input(\"Enter number of elements: \"))\nnumbers = []\n\nfor i in range(n):\n    value = int(input(\"Enter number: \"))\n    numbers.append(value)\n\nprint(\"Original List:\", numbers)\n\n# Insert element\nposition = int(input(\"Enter position to insert: \"))\nvalue = int(input(\"Enter value to insert: \"))\nnumbers.insert(position, value)\n\nprint(\"After Insert:\", numbers)\n\n# Remove element at specified position\nposition = int(input(\"Enter position to remove: \"))\nremoved = numbers.pop(position)\n\nprint(\"Removed Element:\", removed)\nprint(\"After Remove:\", numbers)\n\n# Append and extend\nnumbers.append(60)\nnumbers.extend([70, 80])\n\nprint(\"After Append and Extend:\", numbers)\n\n# Sort ascending\nnumbers.sort()\nprint(\"Ascending Order:\", numbers)\n\n# Sort descending\nnumbers.sort(reverse=True)\nprint(\"Descending Order:\", numbers)\n\n# Reverse list\nnumbers.reverse()\nprint(\"Reversed List:\", numbers)\n\n# Maximum, minimum and sum\nprint(\"Maximum:\", max(numbers))\nprint(\"Minimum:\", min(numbers))\nprint(\"Sum:\", sum(numbers))\n\n# Concatenation and repetition\nprint(\"Concatenation:\", numbers + [90, 100])\nprint(\"Repetition:\", numbers * 2)\n\n# Indexing and membership\nprint(\"First Element:\", numbers[0])\nprint(\"Is 20 Present:\", 20 in numbers)\n\n# List comprehension\neven = [x for x in numbers if x % 2 == 0]\nodd = [x for x in numbers if x % 2 != 0]\nsquares = [x * x for x in numbers]\n\nprint(\"Even Numbers:\", even)\nprint(\"Odd Numbers:\", odd)\nprint(\"Squares:\", squares)",
          "sampleInputs": [
            "4",
            "10",
            "20",
            "30",
            "40",
            "1",
            "15",
            "1"
          ],
          "output": "Enter number of elements: 4\nEnter number: 10\nEnter number: 20\nEnter number: 30\nEnter number: 40\nOriginal List: [10, 20, 30, 40]\nEnter position to insert: 1\nEnter value to insert: 15\nAfter Insert: [10, 15, 20, 30, 40]\nEnter position to remove: 1\nRemoved Element: 15\nAfter Remove: [10, 20, 30, 40]\nAfter Append and Extend: [10, 20, 30, 40, 60, 70, 80]\nAscending Order: [10, 20, 30, 40, 60, 70, 80]\nDescending Order: [80, 70, 60, 40, 30, 20, 10]\nReversed List: [10, 20, 30, 40, 60, 70, 80]\nMaximum: 80\nMinimum: 10\nSum: 310\nConcatenation: [10, 20, 30, 40, 60, 70, 80, 90, 100]\nRepetition: [10, 20, 30, 40, 60, 70, 80, 10, 20, 30, 40, 60, 70, 80]\nFirst Element: 10\nIs 20 Present: True\nEven Numbers: [10, 20, 30, 40, 60, 70, 80]\nOdd Numbers: []\nSquares: [100, 400, 900, 1600, 3600, 4900, 6400]",
          "lines": 62
        },
        {
          "id": "unit-3-p04",
          "codeId": "P04",
          "fileName": "P04_Tuples_And_Sets_Operations.py",
          "originalPath": "Unit No.3/P_04 Write a Python program to perform the following operations using tuples and sets.py",
          "title": "Tuples, Sets & Set Comprehensions",
          "description": "Write a Python program to perform the following operations using tuples and sets",
          "code": "# Create tuple\nroll_numbers = (101, 102, 103, 104, 105)\n\nprint(\"Student Roll Numbers:\", roll_numbers)\n\n# Tuple indexing and slicing\nprint(\"First Roll Number:\", roll_numbers[0])\nprint(\"Last Roll Number:\", roll_numbers[-1])\nprint(\"Sliced Tuple:\", roll_numbers[1:4])\n\n# Tuple concatenation\nnew_tuple = roll_numbers + (106, 107)\nprint(\"Concatenated Tuple:\", new_tuple)\n\n# Create two sets\ncourse_a = {101, 102, 103, 104}\ncourse_b = {103, 104, 105, 106}\n\nprint(\"Course A:\", course_a)\nprint(\"Course B:\", course_b)\n\n# Set operations\nprint(\"Union:\", course_a | course_b)\nprint(\"Intersection:\", course_a & course_b)\nprint(\"Difference:\", course_a - course_b)\nprint(\"Symmetric Difference:\", course_a ^ course_b)\n\n# Subset and superset\nprint(\"Is Subset:\", {101, 102}.issubset(course_a))\nprint(\"Is Superset:\", course_a.issuperset({101, 102}))\n\n# Add and remove elements\ncourse_a.add(107)\nprint(\"After Adding:\", course_a)\n\ncourse_a.remove(107)\nprint(\"After Removing:\", course_a)\n\n# Set comprehension\nsquares = {x * x for x in range(1, 11) if x % 2 == 0}\n\nprint(\"Squares of Even Numbers:\", squares)",
          "sampleInputs": [],
          "output": "Student Roll Numbers: (101, 102, 103, 104, 105)\nFirst Roll Number: 101\nLast Roll Number: 105\nSliced Tuple: (102, 103, 104)\nConcatenated Tuple: (101, 102, 103, 104, 105, 106, 107)\nCourse A: {104, 101, 102, 103}\nCourse B: {104, 105, 106, 103}\nUnion: {101, 102, 103, 104, 105, 106}\nIntersection: {104, 103}\nDifference: {101, 102}\nSymmetric Difference: {101, 102, 105, 106}\nIs Subset: True\nIs Superset: True\nAfter Adding: {101, 102, 103, 104, 107}\nAfter Removing: {101, 102, 103, 104}\nSquares of Even Numbers: {64, 100, 4, 36, 16}",
          "lines": 42
        },
        {
          "id": "unit-3-p05",
          "codeId": "P05",
          "fileName": "P05_Employee_Dictionary_Management.py",
          "originalPath": "Unit No.3/P_05 Write a Python program to maintain employee information using dictionaries.py",
          "title": "Employee Records with Dictionaries",
          "description": "Write a Python program to maintain employee information using dictionaries",
          "code": "# Create employee dictionary\nemployee = {\n    101: {\n        \"Name\": \"Rahul\",\n        \"Department\": \"IT\",\n        \"Salary\": 50000\n    },\n    102: {\n        \"Name\": \"Amit\",\n        \"Department\": \"HR\",\n        \"Salary\": 30000\n    },\n    103: {\n        \"Name\": \"Priya\",\n        \"Department\": \"Finance\",\n        \"Salary\": 60000\n    }\n}\n\nprint(\"Employee Details:\", employee)\n\n# Add employee\nemployee[104] = {\n    \"Name\": \"Neha\",\n    \"Department\": \"IT\",\n    \"Salary\": 45000\n}\n\nprint(\"\\nAfter Adding:\", employee)\n\n# Update employee salary\nemployee[102][\"Salary\"] = 35000\n\nprint(\"\\nAfter Updating:\", employee)\n\n# Delete employee\ndel employee[104]\n\nprint(\"\\nAfter Deleting:\", employee)\n\n# Display keys, values and items\nprint(\"\\nEmployee IDs:\", employee.keys())\nprint(\"Employee Records:\", employee.values())\nprint(\"Key-Value Pairs:\", employee.items())\n\n# Search employee using ID\nsearch_id = 101\n\nif search_id in employee:\n    print(\"\\nEmployee Found:\", employee[search_id])\nelse:\n    print(\"\\nEmployee Not Found\")\n\n# Dictionary comprehension\nsalary_limit = 40000\n\nhigh_salary = {\n    emp_id: details\n    for emp_id, details in employee.items()\n    if details[\"Salary\"] > salary_limit\n}\n\nprint(\"\\nEmployees Earning Above 40000:\", high_salary)",
          "sampleInputs": [],
          "output": "Employee Details: {101: {'Name': 'Rahul', 'Department': 'IT', 'Salary': 50000}, 102: {'Name': 'Amit', 'Department': 'HR', 'Salary': 30000}, 103: {'Name': 'Priya', 'Department': 'Finance', 'Salary': 60000}}\n\nAfter Adding: {101: {'Name': 'Rahul', 'Department': 'IT', 'Salary': 50000}, 102: {'Name': 'Amit', 'Department': 'HR', 'Salary': 30000}, 103: {'Name': 'Priya', 'Department': 'Finance', 'Salary': 60000}, 104: {'Name': 'Neha', 'Department': 'IT', 'Salary': 45000}}\n\nAfter Updating: {101: {'Name': 'Rahul', 'Department': 'IT', 'Salary': 50000}, 102: {'Name': 'Amit', 'Department': 'HR', 'Salary': 35000}, 103: {'Name': 'Priya', 'Department': 'Finance', 'Salary': 60000}, 104: {'Name': 'Neha', 'Department': 'IT', 'Salary': 45000}}\n\nAfter Deleting: {101: {'Name': 'Rahul', 'Department': 'IT', 'Salary': 50000}, 102: {'Name': 'Amit', 'Department': 'HR', 'Salary': 35000}, 103: {'Name': 'Priya', 'Department': 'Finance', 'Salary': 60000}}\n\nEmployee IDs: dict_keys([101, 102, 103])\nEmployee Records: dict_values([{'Name': 'Rahul', 'Department': 'IT', 'Salary': 50000}, {'Name': 'Amit', 'Department': 'HR', 'Salary': 35000}, {'Name': 'Priya', 'Department': 'Finance', 'Salary': 60000}])\nKey-Value Pairs: dict_items([(101, {'Name': 'Rahul', 'Department': 'IT', 'Salary': 50000}), (102, {'Name': 'Amit', 'Department': 'HR', 'Salary': 35000}), (103, {'Name': 'Priya', 'Department': 'Finance', 'Salary': 60000})])\n\nEmployee Found: {'Name': 'Rahul', 'Department': 'IT', 'Salary': 50000}\n\nEmployees Earning Above 40000: {101: {'Name': 'Rahul', 'Department': 'IT', 'Salary': 50000}, 103: {'Name': 'Priya', 'Department': 'Finance', 'Salary': 60000}}",
          "lines": 63
        }
      ]
    },
    {
      "id": "unit-4",
      "unitNumber": 4,
      "folderName": "Unit 4 - Exception Handling, File Processing and Standard Libraries",
      "shortTitle": "Unit 4: Files, Exceptions & Stdlib",
      "title": "Unit 4: Exception Handling, File Processing & Standard Libraries",
      "description": "Try/except/else/finally/raise, text file I/O, seek/tell methods, math/random/datetime, and sys.argv CLI.",
      "count": 5,
      "programs": [
        {
          "id": "unit-4-p01",
          "codeId": "P01",
          "fileName": "P01_Exception_Handling_Demo.py",
          "originalPath": "Unit No. 4/P_01 Write a Python program to demonstrate exception handling for the following situations.py",
          "title": "Exception Handling (try/except/else/finally/raise)",
          "description": "Write a Python program to demonstrate exception handling for the following situations",
          "code": "try:\n    a = int(input(\"Enter first number: \"))\n    b = int(input(\"Enter second number: \"))\n\n    result = a / b\n\n    numbers = [10, 20, 30]\n    index = int(input(\"Enter list index: \"))\n\n    print(\"List Element:\", numbers[index])\n\nexcept ZeroDivisionError:\n    print(\"Error: Division by zero is not allowed\")\n\nexcept ValueError:\n    print(\"Error: Enter valid numerical input\")\n\nexcept IndexError:\n    print(\"Error: Invalid list index\")\n\nelse:\n    print(\"Division Result:\", result)\n\nfinally:\n    print(\"Finally block executed\")\n\n# Using raise\ntry:\n    age = int(input(\"Enter your age: \"))\n\n    if age < 18:\n        raise ValueError(\"Age must be 18 or above\")\n\n    print(\"You are eligible\")\n\nexcept ValueError as e:\n    print(\"Error:\", e)",
          "sampleInputs": [
            "20",
            "5",
            "1",
            "16"
          ],
          "output": "Enter first number: 20\nEnter second number: 5\nEnter list index: 1\nList Element: 20\nDivision Result: 4.0\nFinally block executed\nEnter your age: 16\nError: Age must be 18 or above",
          "lines": 37
        },
        {
          "id": "unit-4-p02",
          "codeId": "P02",
          "fileName": "P02_Student_File_Read_Write_Append.py",
          "originalPath": "Unit No. 4/P_02 Write a Python program to perform the following operations on a text file named student.txt.py",
          "title": "Text File I/O Operations (student.txt)",
          "description": "Write a Python program to perform the following operations on a text file named student.txt",
          "code": "# Open file in write mode\nfile = open(\"student.txt\", \"w\")\n\n# Accept student details\nname = input(\"Enter student name: \")\nroll = input(\"Enter roll number: \")\ncourse = input(\"Enter course: \")\n\n# Write details\nfile.write(\"Student Name: \" + name + \"\\n\")\nfile.write(\"Roll Number: \" + roll + \"\\n\")\nfile.write(\"Course: \" + course + \"\\n\")\n\nfile.close()\n\nprint(\"Student details saved successfully\")\n\n# Open file in append mode\nfile = open(\"student.txt\", \"a\")\n\nfile.write(\"\\nStudent Name: Amit\\n\")\nfile.write(\"Roll Number: 102\\n\")\nfile.write(\"Course: BCA\\n\")\n\nfile.close()\n\nprint(\"Additional record added successfully\")\n\n# Read complete file\nfile = open(\"student.txt\", \"r\")\n\nprint(\"\\nComplete File Contents:\")\nprint(file.read())\n\nfile.close()\n\n# Read line by line\nfile = open(\"student.txt\", \"r\")\n\nprint(\"Reading Line by Line:\")\n\nfor line in file:\n    print(line.strip())\n\nfile.close()",
          "sampleInputs": [
            "Rahul",
            "101",
            "MCA"
          ],
          "output": "Enter student name: Rahul\nEnter roll number: 101\nEnter course: MCA\nStudent details saved successfully\nAdditional record added successfully\n\nComplete File Contents:\nStudent Name: Rahul\nRoll Number: 101\nCourse: MCA\n\nStudent Name: Amit\nRoll Number: 102\nCourse: BCA\n\nReading Line by Line:\nStudent Name: Rahul\nRoll Number: 101\nCourse: MCA\n\nStudent Name: Amit\nRoll Number: 102\nCourse: BCA",
          "lines": 45
        },
        {
          "id": "unit-4-p03",
          "codeId": "P03",
          "fileName": "P03_File_Methods_And_Exceptions.py",
          "originalPath": "Unit No. 4/P_03 Write a Python program to demonstrate various file methods and file-related exception handling.py",
          "title": "File Methods (seek/tell) & File Exceptions",
          "description": "Write a Python program to demonstrate various file methods and file-related exception handling",
          "code": "try:\n    file = open(\"student.txt\", \"r\")\n\n    # Display file name and mode\n    print(\"File Name:\", file.name)\n    print(\"File Mode:\", file.mode)\n\n    # Demonstrate read()\n    print(\"\\nUsing read():\")\n    file.seek(0)\n    print(file.read())\n\n    # Demonstrate readline()\n    print(\"Using readline():\")\n    file.seek(0)\n    print(file.readline())\n\n    # Demonstrate readlines()\n    print(\"Using readlines():\")\n    file.seek(0)\n    print(file.readlines())\n\n    # Demonstrate tell()\n    print(\"Current Position:\", file.tell())\n\n    # Demonstrate seek()\n    file.seek(0)\n    print(\"Position After Seek:\", file.tell())\n\n    file.close()\n\nexcept FileNotFoundError:\n    print(\"Error: File not found\")\n\nexcept PermissionError:\n    print(\"Error: Permission denied\")\n\nelse:\n    print(\"File operations completed successfully\")\n\nfinally:\n    print(\"File operation finished\")",
          "sampleInputs": [],
          "output": "File Name: student.txt\nFile Mode: r\n\nUsing read():\nStudent Name: Rahul\nRoll Number: 101\nCourse: MCA\n\nStudent Name: Amit\nRoll Number: 102\nCourse: BCA\n\nUsing readline():\nStudent Name: Rahul\n\nUsing readlines():\n['Student Name: Rahul\\n', 'Roll Number: 101\\n', 'Course: MCA\\n', '\\n', 'Student Name: Amit\\n', 'Roll Number: 102\\n', 'Course: BCA\\n']\nCurrent Position: 105\nPosition After Seek: 0\nFile operations completed successfully\nFile operation finished",
          "lines": 42
        },
        {
          "id": "unit-4-p04",
          "codeId": "P04",
          "fileName": "P04_Standard_Libraries_Math_Random_Datetime.py",
          "originalPath": "Unit No. 4/P_04 Write separatee Python programs to dmonstrate the use of the following standard libraries.py",
          "title": "Standard Libraries (math, random, datetime)",
          "description": "Write separatee Python programs to dmonstrate the use of the following standard libraries",
          "code": "# Program 1: Math Module\nimport math\n\nnum = 25\nprint(\"--- Math Module ---\")\nprint(\"Square Root:\", math.sqrt(num))\nprint(\"Factorial:\", math.factorial(5))\nprint(\"Power:\", math.pow(2, 3))\nprint(\"Ceiling:\", math.ceil(4.3))\nprint(\"Floor:\", math.floor(4.8))\n\n# Program 2: Random Module\nimport random\n\nprint(\"\\n--- Random Module ---\")\nprint(\"Random Integer:\", random.randint(1, 10))\nnumbers = [10, 20, 30, 40, 50]\nprint(\"Random Element:\", random.choice(numbers))\nrandom.shuffle(numbers)\nprint(\"Shuffled List:\", numbers)\n\n# Program 3: Datetime Module\nimport datetime\n\nprint(\"\\n--- Datetime Module ---\")\nnow = datetime.datetime.now()\nprint(\"Current Date and Time:\", now.strftime(\"%Y-%m-%d %H:%M:%S\"))\ntoday = datetime.date.today()\nprint(\"Day:\", today.day)\nprint(\"Month:\", today.month)\nprint(\"Year:\", today.year)\ndate1 = datetime.date(2026, 1, 1)\ndate2 = datetime.date(2026, 12, 4)\ndifference = date2 - date1\nprint(\"Date Difference:\", difference.days, \"days\")",
          "sampleInputs": [],
          "output": "--- Math Module ---\nSquare Root: 5.0\nFactorial: 120\nPower: 8.0\nCeiling: 5\nFloor: 4\n\n--- Random Module ---\nRandom Integer: 1\nRandom Element: 50\nShuffled List: [20, 10, 30, 50, 40]\n\n--- Datetime Module ---\nCurrent Date and Time: 2026-12-04 21:15:31\nDay: 4\nMonth: 12\nYear: 2026\nDate Difference: 337 days",
          "lines": 35
        },
        {
          "id": "unit-4-p05",
          "codeId": "P05",
          "fileName": "P05_Command_Line_Arguments_Calculator.py",
          "originalPath": "Unit No. 4/P_05 Write a Python program to accept two numbers and an operation through command-line arguments.py",
          "title": "Command-Line Calculator (sys.argv)",
          "description": "Write a Python program to accept two numbers and an operation through command-line arguments",
          "code": "import sys\n\nif len(sys.argv) != 4:\n    print(\"Usage: python P_05.py number1 number2 operator\")\n\nelse:\n    a = float(sys.argv[1])\n    b = float(sys.argv[2])\n    operator = sys.argv[3]\n\n    if operator == \"+\":\n        result = a + b\n\n    elif operator == \"-\":\n        result = a - b\n\n    elif operator == \"*\":\n        result = a * b\n\n    elif operator == \"/\":\n        if b != 0:\n            result = a / b\n        else:\n            result = \"Division by zero is not allowed\"\n\n    else:\n        result = \"Invalid operator\"\n\n    print(\"First Number:\", a)\n    print(\"Second Number:\", b)\n    print(\"Operator:\", operator)\n    print(\"Result:\", result)",
          "sampleInputs": [],
          "output": "$ python P05_Command_Line_Arguments_Calculator.py 10 5 +\nFirst Number: 10.0\nSecond Number: 5.0\nOperator: +\nResult: 15.0\n\n$ python P05_Command_Line_Arguments_Calculator.py 10 5 \"*\"\nFirst Number: 10.0\nSecond Number: 5.0\nOperator: *\nResult: 50.0",
          "lines": 32
        }
      ]
    }
  ]
};
