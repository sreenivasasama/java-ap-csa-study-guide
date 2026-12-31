"""Extra chapter content for AP Units 1 and 2.
quiz options: the FIRST one is correct (the build shuffles them)."""

TOPICS = {}

# ------------------------------------------------------------------ basics
TOPICS['basics'] = dict(
 notes=[('Order of operations, in one table', r'''<div class="scroll-x"><table class="cmp">
<tr><th>Do first</th><th>Operators</th><th>Note</th></tr>
<tr><td>1</td><td><code>( )</code></td><td>Brackets always win</td></tr>
<tr><td>2</td><td><code>(int)</code> <code>(double)</code> <code>-x</code> <code>!</code></td><td>A cast grabs only the value right after it</td></tr>
<tr><td>3</td><td><code>*</code> <code>/</code> <code>%</code></td><td>Left to right</td></tr>
<tr><td>4</td><td><code>+</code> <code>-</code></td><td>Left to right; <code>+</code> with a String joins</td></tr>
<tr><td>5</td><td><code>=</code> <code>+=</code> <code>-=</code> <code>*=</code> <code>/=</code> <code>%=</code></td><td>The right side is finished before storing</td></tr>
</table></div>''')],
 examples=[
  ('Swapping two values needs a third box', r'''int a = 5;
int b = 9;
int temp = a;
a = b;
b = temp;
System.out.println(a + " " + b);''', 'Without temp, a = b would destroy the 5 before it could be copied into b. The same three lines appear inside every sorting algorithm.'),
  ('Peeling digits from a number', r'''int n = 3856;
System.out.println(n % 10);
System.out.println(n / 10);
System.out.println(n / 100 % 10);''', '% 10 reads the last digit and / 10 removes it. To read the hundreds digit, remove two digits first, then read the last one.'),
  ('Compound assignment with a double on the right', r'''int total = 7;
total += 2.9;
System.out.println(total);''', 'total += 2.9 works like total = (int) (total + 2.9). The result 9.9 is cut to 9. Writing total = total + 2.9 would not compile.')],
 fixes=[
  ('double half = 1 / 2;          // 0.0', 'double half = 1.0 / 2;        // 0.5', 'Both numbers in 1 / 2 are ints, so Java divides first and only then stores the result in a double.'),
  ('int cents = price * 100;      // price is a double: will not compile', 'int cents = (int) (price * 100 + 0.5);', 'A double never goes into an int without a cast. Add 0.5 first to round a positive value.')],
 quiz=[
  ('What is printed?', 'System.out.println(2 + 3 * 4 % 5);', ['4', '0', '14', '5'], '3 * 4 is 12, then 12 % 5 is 2, then 2 + 2 is 4.'),
  ('What is printed?', 'System.out.println(1 + 2 + "A" + 1 + 2);', ['3A12', '12A12', '3A3', '12A3'], 'Left to right: 1 + 2 is 3, then 3 + "A" joins to 3A, and every + after that joins text.'),
  ('What is printed?', 'int a = 10;\nint b = 4;\ndouble r = a / b;\nSystem.out.println(r);', ['2.0', '2.5', '2', '3.0'], 'a / b is int division (2). It is widened to 2.0 only when stored.'),
  ('What is printed?', 'int x = 5;\nint y = x;\nx++;\nSystem.out.println(x + " " + y);', ['6 5', '6 6', '5 5', '5 6'], 'int variables copy values. y got its own 5 and does not follow x.'),
  ('What is printed?', 'int n = 29;\nSystem.out.println(n / 10 + n % 10 * 10);', ['92', '29', '11', '110'], 'n / 10 is 2, n % 10 is 9, so 2 + 90 is 92. This reverses a two-digit number.')],
 practice=[
  ('Change machine', 'm', 'Given <code>int cents = 289;</code> print the number of quarters, dimes, nickels and pennies using the fewest coins, separated by spaces.', 'Take the biggest coin first, then keep only the remainder with <code>%=</code>.',
   r'''int quarters = cents / 25;
cents %= 25;
int dimes = cents / 10;
cents %= 10;
int nickels = cents / 5;
int pennies = cents % 5;
System.out.println(quarters + " " + dimes + " " + nickels + " " + pennies);''', 'int cents = 289;\n{S}', '11 1 0 4'),
  ('Last two digits swapped', 'm', 'Given a positive <code>int n</code> with at least two digits, store in <code>result</code> the number with its last two digits swapped (4271 becomes 4217).', 'Separate the front part (<code>n / 100</code>) from the last two digits.',
   r'''int ones = n % 10;
int tens = n / 10 % 10;
int result = n / 100 * 100 + ones * 10 + tens;''', 'int n = 4271;\n{S}\nSystem.out.println(result);', '4217')])

# ------------------------------------------------------------------ methods
TOPICS['methods'] = dict(
 notes=[('Words the exam uses about methods', r'''<div class="scroll-x"><table class="cmp">
<tr><th>Word</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>Signature</b></td><td>Method name plus the ordered parameter types</td><td><code>max(int, int)</code></td></tr>
<tr><td><b>Parameter</b></td><td>The variable in the header</td><td><code>int n</code> in <code>square(int n)</code></td></tr>
<tr><td><b>Argument</b></td><td>The value you pass in the call</td><td><code>7</code> in <code>square(7)</code></td></tr>
<tr><td><b>Return type</b></td><td>Type of the answer; <code>void</code> means no answer</td><td><code>double</code></td></tr>
<tr><td><b>Class (static) method</b></td><td>Called on the class name</td><td><code>Math.sqrt(9)</code></td></tr>
<tr><td><b>Instance method</b></td><td>Called on an object</td><td><code>word.length()</code></td></tr>
</table></div>''')],
 examples=[
  ('A method call is replaced by its return value', r'''public static int square(int n) {
    return n * n;
}
// in main:
System.out.println(square(3) + square(4));
System.out.println(square(square(2)));''', 'Work from the inside out. square(2) becomes 4, then square(4) becomes 16.'),
  ('return ends the method immediately', r'''public static String sign(int n) {
    if (n > 0) {
        return "positive";
    }
    if (n < 0) {
        return "negative";
    }
    return "zero";
}
// in main:
System.out.println(sign(-4));
System.out.println(sign(0));''', 'No else is needed: once a return runs, nothing below it runs.'),
  ('The Math methods on the Quick Reference', r'''System.out.println(Math.abs(-8));
System.out.println(Math.pow(2, 5));
System.out.println(Math.sqrt(49));
System.out.println((int) Math.pow(3, 2) + 1);''', 'pow and sqrt always return a double, so they print with .0 unless you cast.')],
 fixes=[
  ('int roll = (int) Math.random() * 6 + 1;     // always 1', 'int roll = (int) (Math.random() * 6) + 1;   // 1 to 6', 'The cast must cover the whole product. (int) Math.random() alone is always 0.'),
  ('square(5);                    // result thrown away', 'int result = square(5);', 'A non-void method only hands back a value. Store it, print it or use it in an expression.')],
 quiz=[
  ('What is printed?', 'public static int f(int a, int b) {\n    return a - b;\n}\n// in main:\nint a = 2;\nint b = 10;\nSystem.out.println(f(b, a));', ['8', '-8', '12', '2'], 'Arguments match parameters by position, not by name. Inside f, a is 10 and b is 2.'),
  ('What is printed?', 'public static void bump(int x) {\n    x = x + 100;\n}\n// in main:\nint x = 5;\nbump(x);\nSystem.out.println(x);', ['5', '105', '100', 'Compile error'], 'The method changed its own copy of x. The caller still has 5.'),
  ('How many different values can (int) (Math.random() * 5) + 3 produce?', None, ['5', '3', '7', '8'], 'The values are 3, 4, 5, 6 and 7.'),
  ('What is printed?', 'System.out.println(Math.abs(3 - 10) + Math.sqrt(16));', ['11.0', '11', '3.0', '-3.0'], 'abs(-7) is 7 and sqrt(16) is 4.0, so the sum is the double 11.0.'),
  ('Two methods in one class can share a name when…', None, ['their parameter lists differ', 'their return types differ', 'their parameter names differ', 'one is public and one is private'], 'Overloading is decided by the number, types and order of the parameters only.')],
 practice=[
  ('Is it a multiple?', 'e', 'Write <code>public static boolean isMultiple(int a, int b)</code> that returns true when a is a multiple of b. If b is 0, return false.', 'Check for zero before using <code>%</code>.',
   r'''public static boolean isMultiple(int a, int b) {
    return b != 0 && a % b == 0;
}''', '{S}\n// in main:\nSystem.out.println(isMultiple(12, 4) + " " + isMultiple(10, 4) + " " + isMultiple(5, 0));', 'true false false'),
  ('Distance between two points', 'm', 'Write <code>public static double distance(int x1, int y1, int x2, int y2)</code> using the Pythagorean theorem.', 'Use <code>Math.sqrt</code>. Squaring can be a simple multiplication.',
   r'''public static double distance(int x1, int y1, int x2, int y2) {
    int dx = x2 - x1;
    int dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
}''', '{S}\n// in main:\nSystem.out.println(distance(1, 1, 4, 5));', '5.0')])

# ------------------------------------------------------------------ objects
TOPICS['objects'] = dict(
 notes=[('Three lines you must be able to explain', r'''<div class="scroll-x"><table class="cmp">
<tr><th>Line</th><th>What happens</th></tr>
<tr><td><code>Dog d;</code></td><td>A reference variable exists. No Dog object yet.</td></tr>
<tr><td><code>d = new Dog("Rex");</code></td><td><code>new</code> builds an object, the constructor fills it in, and <code>d</code> stores the reference to it.</td></tr>
<tr><td><code>Dog e = d;</code></td><td>Copies the reference. Still only <b>one</b> Dog, now with two names.</td></tr>
</table></div>''')],
 examples=[
  ('Each object keeps its own instance variables', r'''public static class Tally {
    private int count;
    public void add() { count++; }
    public int get() { return count; }
}
// in main:
Tally red = new Tally();
Tally blue = new Tally();
red.add();
red.add();
blue.add();
System.out.println(red.get() + " " + blue.get());''', 'Two calls to new make two objects, and each has a separate count.'),
  ('Calling a method on null', r'''String name = null;
System.out.println("before");
System.out.println(name.length());''', 'null means "refers to no object". The program compiles, runs the first print, then crashes with a NullPointerException.')],
 fixes=[
  ('Dog d;\nd.bark();                     // no object was made', 'Dog d = new Dog("Rex");\nd.bark();', 'Declaring a variable does not create an object. Only new does.')],
 quiz=[
  ('How many objects are created?', None, ['2', '3', '1', '4'], 'Only new creates objects: String-free example a = new Dog(), b = a, c = new Dog() makes 2 Dogs.'),
  ('A constructor…', None, ['has the same name as its class and no return type', 'has a void return type', 'must have at least one parameter', 'can only be called once per program'], 'Writing void in front turns it into an ordinary method.'),
  ('What is printed?', 'String a = null;\nif (a != null && a.length() > 0) {\n    System.out.println("text");\n} else {\n    System.out.println("none");\n}', ['none', 'text', 'NullPointerException', 'Compile error'], 'a != null is false, so && never evaluates a.length().'),
  ('What does a variable of a class type store?', None, ['A reference to an object', 'The whole object', 'A copy of the class', 'The constructor'], 'That is why copying the variable does not copy the object.')],
 practice=[
  ('Write a Rectangle class', 'e', 'Write class <code>Rectangle</code> with private <code>int width, height</code>, a constructor that sets both, and a method <code>area()</code>.', None,
   r'''public class Rectangle {
    private int width;
    private int height;

    public Rectangle(int w, int h) {
        width = w;
        height = h;
    }

    public int area() {
        return width * height;
    }
}''', '{S}\n// in main:\nSystem.out.println(new Rectangle(4, 6).area());', '24')])
TOPICS['objects']['quiz'][0] = ('How many Dog objects does this create?', 'Dog a = new Dog();\nDog b = a;\nDog c = new Dog();', ['2', '3', '1', '4'], 'Only new creates objects. b is a second name for the first Dog.')

# ------------------------------------------------------------------ strings
TOPICS['strings'] = dict(
 notes=[('String methods at a glance (String s = "banana")', r'''<div class="scroll-x"><table class="cmp">
<tr><th>Call</th><th>Result</th><th>Remember</th></tr>
<tr><td><code>s.length()</code></td><td><code>6</code></td><td>Last index is <code>length() - 1</code></td></tr>
<tr><td><code>s.substring(2)</code></td><td><code>"nana"</code></td><td>From index 2 to the end</td></tr>
<tr><td><code>s.substring(1, 4)</code></td><td><code>"ana"</code></td><td>Length is <code>4 - 1</code></td></tr>
<tr><td><code>s.substring(2, 3)</code></td><td><code>"n"</code></td><td>One letter, as a String</td></tr>
<tr><td><code>s.indexOf("na")</code></td><td><code>2</code></td><td>First match, or <code>-1</code></td></tr>
<tr><td><code>s.equals("Banana")</code></td><td><code>false</code></td><td>Case matters</td></tr>
<tr><td><code>s.compareTo("apple")</code></td><td>positive</td><td>"banana" comes after "apple"</td></tr>
</table></div>''')],
 examples=[
  ('Counting matches with substring', r'''String s = "mississippi";
int count = 0;
for (int i = 0; i < s.length() - 1; i++) {
    if (s.substring(i, i + 2).equals("ss")) {
        count++;
    }
}
System.out.println(count);''', 'For a two-letter window the loop stops at length() - 2, so i + 2 never goes past the end.'),
  ('Splitting a line of text', r'''String line = "Maya,11,95.5";
String[] parts = line.split(",");
System.out.println(parts.length);
System.out.println(parts[0]);
int grade = Integer.parseInt(parts[1]);
double score = Double.parseDouble(parts[2]);
System.out.println(grade + 1);
System.out.println(score);''', 'split gives an array of Strings. parseInt and parseDouble turn text into numbers so you can do math with them.'),
  ('Building a reversed copy', r'''String s = "code";
String rev = "";
for (int i = 0; i < s.length(); i++) {
    rev = s.substring(i, i + 1) + rev;
}
System.out.println(rev);''', 'Each new letter is put in front of what is already there, so the order flips.')],
 fixes=[
  ('if (answer == "yes")', 'if (answer.equals("yes"))', '== asks whether two references point to the same object. equals compares the characters.'),
  ('s.substring(0, s.length() - 1);     // s is unchanged', 's = s.substring(0, s.length() - 1);', 'No String method changes the String. Keep the returned one.')],
 quiz=[
  ('What is printed?', 'String s = "programming";\nSystem.out.println(s.substring(3, 7));', ['gram', 'ogra', 'gramm', 'rogr'], 'Indexes 3 through 6 are g, r, a, m.'),
  ('What is printed?', 'String s = "banana";\nSystem.out.println(s.indexOf("an") + s.indexOf("x"));', ['0', '1', '-1', '2'], 'indexOf("an") is 1 and indexOf("x") is -1. These are ints, so they are added: 0.'),
  ('What is printed?', 'String s = "Java";\ns.toUpperCase();\ns = s + "17";\nSystem.out.println(s);', ['Java17', 'JAVA17', 'Java', 'Java 17'], 'The result of toUpperCase() was thrown away.'),
  ('What happens?', 'String s = "cat";\nSystem.out.println(s.substring(1, 5));', ['StringIndexOutOfBoundsException', 'Prints at', 'Prints at followed by spaces', 'Compile error'], 'The end index may be at most length(), which is 3.'),
  ('What is printed?', 'String a = "apple";\nSystem.out.println(a.compareTo("apple") == 0);', ['true', 'false', '0', 'Compile error'], 'compareTo returns 0 exactly when the Strings are equal.')],
 practice=[
  ('Count the vowels', 'm', 'Write <code>public static int countVowels(String s)</code> for lowercase text. Use only substring and indexOf.', 'A letter is a vowel if <code>"aeiou".indexOf(letter) >= 0</code>.',
   r'''public static int countVowels(String s) {
    int count = 0;
    for (int i = 0; i < s.length(); i++) {
        if ("aeiou".indexOf(s.substring(i, i + 1)) >= 0) {
            count++;
        }
    }
    return count;
}''', '{S}\n// in main:\nSystem.out.println(countVowels("education"));', '5'),
  ('Palindrome check', 'm', 'Write <code>public static boolean isPalindrome(String s)</code> that returns true when s reads the same both ways.', 'Compare letter i with letter <code>length() - 1 - i</code>.',
   r'''public static boolean isPalindrome(String s) {
    for (int i = 0; i < s.length() / 2; i++) {
        int j = s.length() - 1 - i;
        if (!s.substring(i, i + 1).equals(s.substring(j, j + 1))) {
            return false;
        }
    }
    return true;
}''', '{S}\n// in main:\nSystem.out.println(isPalindrome("level") + " " + isPalindrome("levels"));', 'true false')])

# ------------------------------------------------------------------ memory
TOPICS['memory'] = dict(
 notes=[('What gets copied?', r'''<div class="scroll-x"><table class="cmp">
<tr><th>You write</th><th>Copied</th><th>Can a change through the copy affect the original?</th></tr>
<tr><td><code>int b = a;</code></td><td>the number</td><td>No</td></tr>
<tr><td><code>int[] b = a;</code></td><td>the reference</td><td>Yes: <code>b[0] = 9;</code> is seen through <code>a</code></td></tr>
<tr><td><code>b = new int[3];</code> afterwards</td><td>a new reference</td><td>No: <code>b</code> now points somewhere else</td></tr>
</table></div>''')],
 examples=[
  ('Changing the object versus re-pointing the variable', r'''public static void change(int[] data) {
    data[0] = 99;
    data = new int[2];
    data[0] = 5;
}
// in main:
int[] nums = {1, 2};
change(nums);
System.out.println(nums[0]);''', 'data[0] = 99 reaches the shared array. After data = new int[2], the parameter points to a different array that disappears when the method ends.')],
 fixes=[
  ('int[] copy = original;              // same array', 'int[] copy = new int[original.length];\nfor (int i = 0; i < original.length; i++) {\n    copy[i] = original[i];\n}', 'To get an independent copy you must create a new array and copy each element.')],
 quiz=[
  ('What is printed?', 'int[] a = {1, 2, 3};\nint[] b = a;\nb[1] = 20;\nSystem.out.println(a[1]);', ['20', '2', '1', '0'], 'a and b refer to the same array.'),
  ('What is printed?', 'int[] a = {4};\nint[] b = {4};\nSystem.out.println(a == b);', ['false', 'true', '4', 'Compile error'], 'Two separate arrays with equal contents. == compares references.'),
  ('Where do local variables of a method live?', None, ['In that method\'s frame on the stack', 'On the heap', 'Inside the object', 'In the .class file'], 'The frame is removed when the method returns.'),
  ('When can an object be garbage collected?', None, ['When no reference can reach it', 'When its method returns', 'When its variable is copied', 'Only when the program ends'], 'Reachability is what matters.')],
 practice=[
  ('Swap inside an array', 'm', 'Write <code>public static void swap(int[] a, int i, int j)</code> that exchanges two elements. Why does this work when swapping two int parameters would not?', 'The method receives a reference to the caller\'s array.',
   r'''public static void swap(int[] a, int i, int j) {
    int temp = a[i];
    a[i] = a[j];
    a[j] = temp;
}''', '{S}\n// in main:\nint[] a = {1, 2, 3};\nswap(a, 0, 2);\nSystem.out.println(a[0] + " " + a[2]);', '3 1')])

# ------------------------------------------------------------------ logic
TOPICS['logic'] = dict(
 notes=[('Truth table and opposites', r'''<div class="grid2" style="margin-top:0"><div class="scroll-x"><table class="cmp">
<tr><th>a</th><th>b</th><th>a &amp;&amp; b</th><th>a || b</th><th>!a</th></tr>
<tr><td>T</td><td>T</td><td>T</td><td>T</td><td>F</td></tr>
<tr><td>T</td><td>F</td><td>F</td><td>T</td><td>F</td></tr>
<tr><td>F</td><td>T</td><td>F</td><td>T</td><td>T</td></tr>
<tr><td>F</td><td>F</td><td>F</td><td>F</td><td>T</td></tr></table></div>
<div class="scroll-x"><table class="cmp"><tr><th>Condition</th><th>Its opposite</th></tr>
<tr><td><code>x &gt; 5</code></td><td><code>x &lt;= 5</code></td></tr>
<tr><td><code>x &gt;= 5</code></td><td><code>x &lt; 5</code></td></tr>
<tr><td><code>x == 5</code></td><td><code>x != 5</code></td></tr>
<tr><td><code>a &amp;&amp; b</code></td><td><code>!a || !b</code></td></tr>
<tr><td><code>a || b</code></td><td><code>!a &amp;&amp; !b</code></td></tr></table></div></div>''')],
 examples=[
  ('Separate ifs versus else-if', r'''int score = 95;
int a = 0;
if (score > 70) a++;
if (score > 80) a++;
if (score > 90) a++;
int b = 0;
if (score > 70) b++;
else if (score > 80) b++;
else if (score > 90) b++;
System.out.println(a + " " + b);''', 'Separate ifs are all tested. An else-if chain stops at the first true test, so put the strictest test first.'),
  ('A leap year in one expression', r'''int year = 2100;
boolean leap = year % 4 == 0 && (year % 100 != 0 || year % 400 == 0);
System.out.println(leap);''', 'Divisible by 4, except centuries, unless the century is divisible by 400. The brackets matter.'),
  ('The guard pattern', r'''int count = 0;
int total = 50;
if (count != 0 && total / count > 10) {
    System.out.println("high");
} else {
    System.out.println("safe");
}''', 'The left side protects the right side. Because count != 0 is false, the division by zero never happens.')],
 fixes=[
  ('if (0 < x < 10)                     // will not compile', 'if (0 < x && x < 10)', 'Java compares two values at a time. Join two comparisons with &&.'),
  ('if (ready == true)', 'if (ready)', 'A boolean is already true or false. The longer form also invites the typo if (ready = true), which assigns instead of testing.'),
  ('if (x > 0);\n{\n    System.out.println("positive");   // always runs\n}', 'if (x > 0) {\n    System.out.println("positive");\n}', 'A semicolon after the condition is an empty statement: the if ends there.')],
 quiz=[
  ('What is printed?', 'boolean a = true;\nboolean b = false;\nSystem.out.println(a || b && false);', ['true', 'false', 'Compile error', 'Nothing'], '&& binds tighter than ||, so this is a || (b && false).'),
  ('Which is equivalent to !(age >= 13 && age <= 19)?', None, ['age < 13 || age > 19', 'age < 13 && age > 19', 'age <= 13 || age >= 19', 'age > 13 && age < 19'], 'De Morgan: flip && to || and reverse each comparison.'),
  ('What is printed?', 'int n = 15;\nif (n % 3 == 0) {\n    System.out.print("Fizz");\n}\nif (n % 5 == 0) {\n    System.out.print("Buzz");\n}', ['FizzBuzz', 'Fizz', 'Buzz', 'Nothing'], 'These are two separate if statements, so both can run.'),
  ('What is printed?', 'int x = 4;\nif (x > 2)\n    if (x > 6)\n        System.out.print("A");\n    else\n        System.out.print("B");', ['B', 'A', 'AB', 'Nothing'], 'An else belongs to the nearest unmatched if, here x > 6.')],
 practice=[
  ('Largest of three', 'e', 'Write <code>public static int largest(int a, int b, int c)</code> without using Math.max.', None,
   r'''public static int largest(int a, int b, int c) {
    int big = a;
    if (b > big) {
        big = b;
    }
    if (c > big) {
        big = c;
    }
    return big;
}''', '{S}\n// in main:\nSystem.out.println(largest(3, 9, 4) + " " + largest(-5, -2, -9));', '9 -2'),
  ('Ticket price', 'm', 'Write <code>public static int price(int age, boolean member)</code>: under 6 is free, under 18 costs 8, everyone else 12. Members get 2 off any paid ticket.', 'Find the base price first, then apply the discount.',
   r'''public static int price(int age, boolean member) {
    int cost;
    if (age < 6) {
        cost = 0;
    } else if (age < 18) {
        cost = 8;
    } else {
        cost = 12;
    }
    if (member && cost > 0) {
        cost -= 2;
    }
    return cost;
}''', '{S}\n// in main:\nSystem.out.println(price(4, true) + " " + price(17, true) + " " + price(18, false));', '0 6 12')])

# ------------------------------------------------------------------ loops
TOPICS['loops'] = dict(
 notes=[('How many times does it run?', r'''<div class="scroll-x"><table class="cmp">
<tr><th>Header</th><th>Passes</th></tr>
<tr><td><code>for (int i = 0; i &lt; n; i++)</code></td><td><code>n</code></td></tr>
<tr><td><code>for (int i = 1; i &lt;= n; i++)</code></td><td><code>n</code></td></tr>
<tr><td><code>for (int i = 0; i &lt;= n; i++)</code></td><td><code>n + 1</code></td></tr>
<tr><td><code>for (int i = a; i &lt; b; i++)</code></td><td><code>b - a</code></td></tr>
<tr><td><code>for (int i = 0; i &lt; n; i += 2)</code></td><td><code>(n + 1) / 2</code></td></tr>
</table></div><p>These assume the range is not empty. If the test is false at the start, the body runs 0 times.</p>''')],
 examples=[
  ('A trace table in code', r'''int sum = 0;
for (int i = 1; i <= 4; i++) {
    sum += i;
    System.out.println(i + " -> " + sum);
}''', 'Write the same two columns on scratch paper for any loop question: the loop variable and the value being built.'),
  ('A while loop with an unknown number of passes', r'''int n = 40;
int steps = 0;
while (n > 1) {
    n /= 2;
    steps++;
}
System.out.println(n + " " + steps);''', 'n goes 40, 20, 10, 5, 2, 1. Use while when you cannot say in advance how many passes are needed.'),
  ('Nested loops: the inner one restarts every time', r'''for (int row = 1; row <= 3; row++) {
    for (int k = 0; k < row; k++) {
        System.out.print("*");
    }
    System.out.println();
}''', 'The outer loop picks the line. The inner loop fills that line.')],
 fixes=[
  ('int i = 0;\nwhile (i < 5) {\n    System.out.println(i);      // never ends\n}', 'int i = 0;\nwhile (i < 5) {\n    System.out.println(i);\n    i++;\n}', 'Something in the body must move the condition towards false.'),
  ('for (int i = 0; i < n; i++) {\n    int sum = 0;               // reset every pass\n    sum += i;\n}', 'int sum = 0;\nfor (int i = 0; i < n; i++) {\n    sum += i;\n}', 'Declare totals and counters before the loop, or they restart and cannot be used afterwards.')],
 quiz=[
  ('What is printed?', 'int x = 0;\nfor (int i = 10; i > 0; i -= 3) {\n    x++;\n}\nSystem.out.println(x);', ['4', '3', '5', '10'], 'i is 10, 7, 4, 1.'),
  ('How many stars are printed?', 'for (int i = 0; i < 4; i++) {\n    for (int j = i; j < 4; j++) {\n        System.out.print("*");\n    }\n}', ['10', '16', '4', '6'], '4 + 3 + 2 + 1 is 10.'),
  ('What is printed?', 'int i = 5;\nwhile (i < 5) {\n    i++;\n}\nSystem.out.println(i);', ['5', '6', '4', 'Nothing'], 'The test is false immediately, so the body never runs.'),
  ('What is printed?', 'int n = 507;\nint s = 0;\nwhile (n > 0) {\n    s += n % 10;\n    n /= 10;\n}\nSystem.out.println(s);', ['12', '705', '507', '13'], '7 + 0 + 5 is 12.')],
 practice=[
  ('Is it prime?', 'm', 'Write <code>public static boolean isPrime(int n)</code>.', 'Numbers below 2 are not prime. Test divisors from 2 while <code>d * d &lt;= n</code>.',
   r'''public static boolean isPrime(int n) {
    if (n < 2) {
        return false;
    }
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            return false;
        }
    }
    return true;
}''', '{S}\n// in main:\nString s = "";\nfor (int i = 1; i <= 20; i++) {\n    if (isPrime(i)) s += i + " ";\n}\nSystem.out.println(s);', '2 3 5 7 11 13 17 19'),
  ('Largest digit', 'm', 'Write <code>public static int largestDigit(int n)</code> for a positive n.', None,
   r'''public static int largestDigit(int n) {
    int best = 0;
    while (n > 0) {
        best = Math.max(best, n % 10);
        n /= 10;
    }
    return best;
}''', '{S}\n// in main:\nSystem.out.println(largestDigit(38291));', '9')])
