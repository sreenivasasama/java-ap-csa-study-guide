"""Extra chapter content for AP Units 3 and 4 and the college-prep tabs.
quiz options: the FIRST one is correct (the build shuffles them)."""

TOPICS = {}

TOPICS['encapsulation'] = dict(
 notes=[('The class-design checklist', r'''<div class="scroll-x"><table class="cmp">
<tr><th>Piece</th><th>Usual access</th><th>Why</th></tr>
<tr><td>Instance variables</td><td><code>private</code></td><td>Only this class can change them</td></tr>
<tr><td>Constructors</td><td><code>public</code></td><td>Others must be able to create objects</td></tr>
<tr><td>Accessor (getter)</td><td><code>public</code>, returns a value</td><td>Read without changing</td></tr>
<tr><td>Mutator (setter)</td><td><code>public</code>, usually <code>void</code></td><td>Change under your rules</td></tr>
<tr><td>Helper methods</td><td><code>private</code></td><td>Inside detail, free to change later</td></tr>
</table></div>''')],
 examples=[
  ('A mutator that protects a rule', r'''public static class Thermostat {
    private int temp = 70;

    public void setTemp(int t) {
        if (t >= 50 && t <= 90) {
            temp = t;
        }
    }

    public int getTemp() { return temp; }
}
// in main:
Thermostat th = new Thermostat();
th.setTemp(120);
System.out.println(th.getTemp());
th.setTemp(65);
System.out.println(th.getTemp());''', 'The bad value is simply ignored. Because temp is private, no code outside the class can get around the check.'),
  ('toString gives an object readable text', r'''public static class Book {
    private String title;
    private int pages;

    public Book(String t, int p) {
        title = t;
        pages = p;
    }

    public String toString() {
        return title + " (" + pages + " pages)";
    }
}
// in main:
Book b = new Book("Java Basics", 210);
System.out.println(b);''', 'println calls toString() automatically. Without it you would see something like Book@1b6d3586.')],
 fixes=[
  ('public double balance;                 // anyone can write -500', 'private double balance;\npublic double getBalance() { return balance; }', 'Hide the data and offer only the operations you want to allow.'),
  ('public void getName() {\n    System.out.println(name);\n}', 'public String getName() {\n    return name;\n}', 'An accessor returns the value. Printing is not the same as returning.')],
 quiz=[
  ('Which method is a mutator?', None, ['public void addPoints(int p)', 'public int getPoints()', 'public String toString()', 'public boolean isWinner()'], 'A mutator changes the object\'s state.'),
  ('A private instance variable can be used directly by…', None, ['any method inside the same class', 'only the constructor', 'any class in the program', 'only accessor methods'], 'private means visible inside the class body.'),
  ('Why make instance variables private?', None, ['So the class controls how its data changes', 'So the program runs faster', 'So the variables never change', 'So no objects can be created'], 'This is the heart of encapsulation.')],
 practice=[
  ('A counter with a limit', 'm', 'Write class <code>Parking</code> with a private capacity and count. <code>park()</code> adds a car and returns true, or returns false when full. <code>getCount()</code> returns the count.', 'The capacity comes in through the constructor.',
   r'''public class Parking {
    private int capacity;
    private int count;

    public Parking(int cap) {
        capacity = cap;
        count = 0;
    }

    public boolean park() {
        if (count >= capacity) {
            return false;
        }
        count++;
        return true;
    }

    public int getCount() {
        return count;
    }
}''', '{S}\n// in main:\nParking p = new Parking(2);\nSystem.out.println(p.park() + " " + p.park() + " " + p.park() + " " + p.getCount());', 'true true false 2')])

TOPICS['ctors'] = dict(
 notes=[('Where does a variable live?', r'''<div class="scroll-x"><table class="cmp">
<tr><th>Kind</th><th>Declared</th><th>One copy per</th><th>Default value</th></tr>
<tr><td>Instance variable</td><td>in the class</td><td>object</td><td><code>0</code>, <code>0.0</code>, <code>false</code>, <code>null</code></td></tr>
<tr><td>Static variable</td><td>in the class, with <code>static</code></td><td>class (shared)</td><td>same as above</td></tr>
<tr><td>Local variable</td><td>in a method or block</td><td>method call</td><td>none: assign it first</td></tr>
<tr><td>Parameter</td><td>in the header</td><td>method call</td><td>the argument</td></tr>
</table></div>''')],
 examples=[
  ('A static variable is shared by every object', r'''public static class Ticket {
    private static int next = 100;
    private int number;

    public Ticket() {
        number = next;
        next++;
    }

    public int getNumber() { return number; }
}
// in main:
Ticket a = new Ticket();
Ticket b = new Ticket();
System.out.println(a.getNumber() + " " + b.getNumber());''', 'There is one next for the whole class and one number in each object. This is how automatic ID numbers work.'),
  ('this.name = name', r'''public static class Pet {
    private String name;

    public Pet(String name) {
        this.name = name;
    }

    public String getName() { return name; }
}
// in main:
System.out.println(new Pet("Momo").getName());''', 'The parameter hides the instance variable of the same name. this.name means "the one belonging to this object".')],
 fixes=[
  ('public void Student(String n) {      // a method, not a constructor\n    name = n;\n}', 'public Student(String n) {\n    name = n;\n}', 'A constructor has no return type at all.'),
  ('public Student(String name) {\n    name = name;                     // assigns the parameter to itself\n}', 'public Student(String name) {\n    this.name = name;\n}', 'Without this, both names mean the parameter and the field stays null.')],
 quiz=[
  ('What is printed?', 'public static class P {\n    private int v;\n    public P(int v) {\n        v = v;\n    }\n    public int get() { return v; }\n}\n// in main:\nSystem.out.println(new P(7).get());', ['0', '7', 'Compile error', 'null'], 'v = v assigns the parameter to itself. The instance variable keeps its default 0.'),
  ('A static method cannot directly use…', None, ['instance variables of the class', 'static variables of the class', 'its own parameters', 'local variables it declares'], 'It is not called on any particular object, so there is no this.'),
  ('What is printed?', 'public static class N {\n    private static int total = 0;\n    public N() { total++; }\n    public static int getTotal() { return total; }\n}\n// in main:\nnew N();\nnew N();\nnew N();\nSystem.out.println(N.getTotal());', ['3', '1', '0', 'Compile error'], 'All three constructor calls increase the same shared variable.'),
  ('If a class declares a constructor with a parameter, then new ClassName() with no arguments…', None, ['does not compile unless you also write that constructor', 'still works', 'sets every field to the parameter', 'throws an exception when run'], 'Java supplies a no-parameter constructor only when you write none.')],
 practice=[
  ('Running best score', 'm', 'Write class <code>Game</code> whose constructor takes a score. Each object has its own score, and the class remembers the highest score of all games in <code>getBest()</code>. Scores are never negative.', 'The best value must be <code>static</code>.',
   r'''public class Game {
    private static int best = 0;
    private int score;

    public Game(int score) {
        this.score = score;
        if (score > best) {
            best = score;
        }
    }

    public int getScore() {
        return score;
    }

    public static int getBest() {
        return best;
    }
}''', '{S}\n// in main:\nGame a = new Game(40);\nGame b = new Game(75);\nGame c = new Game(60);\nSystem.out.println(a.getScore() + " " + Game.getBest());', '40 75')])

TOPICS['arrays'] = dict(
 notes=[('Six array patterns to know cold', r'''<div class="scroll-x"><table class="cmp">
<tr><th>Task</th><th>Start with</th><th>Inside the loop</th></tr>
<tr><td>Sum or average</td><td><code>sum = 0</code></td><td><code>sum += a[i];</code></td></tr>
<tr><td>Largest</td><td><code>best = a[0]</code></td><td><code>if (a[i] &gt; best) best = a[i];</code></td></tr>
<tr><td>Count matches</td><td><code>count = 0</code></td><td><code>if (test) count++;</code></td></tr>
<tr><td>Search</td><td>nothing</td><td><code>if (a[i] == key) return i;</code> then <code>return -1;</code> after</td></tr>
<tr><td>All satisfy?</td><td>nothing</td><td><code>if (!test) return false;</code> then <code>return true;</code> after</td></tr>
<tr><td>Compare neighbours</td><td><code>i = 1</code></td><td>use <code>a[i - 1]</code> and <code>a[i]</code></td></tr>
</table></div>''')],
 examples=[
  ('Shift every element one place left', r'''int[] a = {3, 5, 7, 9};
int first = a[0];
for (int i = 0; i < a.length - 1; i++) {
    a[i] = a[i + 1];
}
a[a.length - 1] = first;
for (int v : a) System.out.print(v + " ");''', 'Save the first value before it is overwritten. The loop stops at length - 2 because it reads i + 1.'),
  ('for-each gives you a copy of each value', r'''int[] a = {1, 2, 3};
for (int v : a) {
    v = v * 10;
}
System.out.println(a[0] + a[1] + a[2]);''', 'Changing v changes only the copy. To modify an array, use an index loop.'),
  ('Longest run of equal neighbours', r'''int[] a = {4, 4, 2, 2, 2, 7};
int best = 1;
int run = 1;
for (int i = 1; i < a.length; i++) {
    if (a[i] == a[i - 1]) {
        run++;
    } else {
        run = 1;
    }
    best = Math.max(best, run);
}
System.out.println(best);''', 'Keep two values: the run you are in and the best run so far.')],
 fixes=[
  ('for (int i = 0; i <= a.length; i++)   // one step too far', 'for (int i = 0; i < a.length; i++)', 'Indexes run from 0 to length - 1. Using <= throws ArrayIndexOutOfBoundsException.'),
  ('int max = 0;                          // wrong if all values are negative', 'int max = a[0];', 'Start from a value that is really in the array.')],
 quiz=[
  ('What is printed?', 'int[] a = new int[4];\na[1] = 5;\nSystem.out.println(a[0] + a[1] + a.length);', ['9', '054', '6', '5'], 'Unset int elements are 0, so 0 + 5 + 4 is 9.'),
  ('What is printed?', 'int[] a = {2, 4, 6, 8};\nfor (int i = 1; i < a.length; i++) {\n    a[i] += a[i - 1];\n}\nSystem.out.println(a[3]);', ['20', '14', '8', '12'], 'The array becomes 2, 6, 12, 20. Each step uses the already updated neighbour.'),
  ('A String array made with new String[3] contains…', None, ['three null references', 'three empty Strings', 'three zeros', 'nothing; its length is 0'], 'Object arrays start full of null.'),
  ('At most how many elements does binary search check in a sorted array of 100?', None, ['7', '50', '100', '10'], 'Halving 100 reaches 1 after about 7 checks.')],
 practice=[
  ('Is it sorted?', 'e', 'Write <code>public static boolean isSorted(int[] a)</code> for non-decreasing order.', 'Look for one bad neighbouring pair.',
   r'''public static boolean isSorted(int[] a) {
    for (int i = 1; i < a.length; i++) {
        if (a[i] < a[i - 1]) {
            return false;
        }
    }
    return true;
}''', '{S}\n// in main:\nSystem.out.println(isSorted(new int[]{1, 2, 2, 5}) + " " + isSorted(new int[]{3, 1}));', 'true false'),
  ('Reverse in place', 'm', 'Write <code>public static void reverse(int[] a)</code> without creating a second array.', 'Swap from both ends and stop in the middle.',
   r'''public static void reverse(int[] a) {
    for (int i = 0; i < a.length / 2; i++) {
        int temp = a[i];
        a[i] = a[a.length - 1 - i];
        a[a.length - 1 - i] = temp;
    }
}''', '{S}\n// in main:\nint[] a = {1, 2, 3, 4, 5};\nreverse(a);\nSystem.out.println(a[0] + " " + a[1] + " " + a[2] + " " + a[3] + " " + a[4]);', '5 4 3 2 1')])

TOPICS['arraylist'] = dict(
 notes=[('Methods on the Quick Reference', r'''<div class="scroll-x"><table class="cmp">
<tr><th>Call</th><th>Does</th><th>Returns</th></tr>
<tr><td><code>add(x)</code></td><td>Appends at the end</td><td><code>true</code></td></tr>
<tr><td><code>add(i, x)</code></td><td>Inserts at i; later items shift right</td><td>nothing</td></tr>
<tr><td><code>get(i)</code></td><td>Reads position i</td><td>the element</td></tr>
<tr><td><code>set(i, x)</code></td><td>Replaces position i</td><td>the <b>old</b> element</td></tr>
<tr><td><code>remove(i)</code></td><td>Deletes position i; later items shift left</td><td>the removed element</td></tr>
<tr><td><code>size()</code></td><td>Counts elements</td><td>an <code>int</code></td></tr>
</table></div><p>With <code>ArrayList&lt;Integer&gt;</code>, <code>list.remove(0)</code> removes the item at <b>index</b> 0, not the value 0.</p>''')],
 examples=[
  ('set and remove hand back the old value', r'''ArrayList<String> list = new ArrayList<String>();
list.add("a");
list.add("b");
list.add("c");
System.out.println(list.set(1, "z"));
System.out.println(list.remove(0));
System.out.println(list);''', 'These return values let you keep what you replaced or removed.'),
  ('Keeping a list sorted while inserting', r'''ArrayList<Integer> list = new ArrayList<Integer>();
int[] input = {5, 2, 8, 1};
for (int x : input) {
    int i = 0;
    while (i < list.size() && list.get(i) < x) {
        i++;
    }
    list.add(i, x);
}
System.out.println(list);''', 'Walk past everything smaller, then insert there. The i < list.size() test comes first so get is never out of bounds.')],
 fixes=[
  ('for (int i = 0; i < list.size(); i++) {\n    if (list.get(i) < 0) list.remove(i);     // skips neighbours\n}', 'for (int i = list.size() - 1; i >= 0; i--) {\n    if (list.get(i) < 0) list.remove(i);\n}', 'Going backwards, the items that shift have already been checked.'),
  ('if (names.get(i) == target)', 'if (names.get(i).equals(target))', 'List elements are objects. Compare Strings and other objects with equals.')],
 quiz=[
  ('What is printed?', 'ArrayList<Integer> a = new ArrayList<Integer>();\na.add(10);\na.add(20);\na.add(0, 30);\nSystem.out.println(a);', ['[30, 10, 20]', '[10, 20, 30]', '[30, 20]', '[10, 30, 20]'], 'add(0, 30) inserts at the front.'),
  ('What is printed?', 'ArrayList<Integer> a = new ArrayList<Integer>();\nfor (int i = 1; i <= 4; i++) a.add(i);\nfor (int i = 0; i < a.size(); i++) a.remove(i);\nSystem.out.println(a);', ['[2, 4]', '[]', '[1, 3]', '[4]'], 'Removing index 0 slides 2 to the front, then index 1 (the 3) is removed.'),
  ('What happens?', 'ArrayList<String> a = new ArrayList<String>();\na.add("x");\nSystem.out.println(a.get(a.size()));', ['IndexOutOfBoundsException', 'Prints x', 'Prints null', 'Compile error'], 'The last valid index is size() - 1.'),
  ('Which declaration is legal?', None, ['ArrayList<Double> d = new ArrayList<Double>();', 'ArrayList<double> d = new ArrayList<double>();', 'ArrayList[double] d;', 'ArrayList d = new ArrayList<int>();'], 'Type arguments must be classes, so use the wrapper Double.')],
 practice=[
  ('Remove short words', 'm', 'Write <code>public static void removeShort(ArrayList&lt;String&gt; words, int min)</code> that removes every word shorter than min.', 'Traverse from the back.',
   r'''public static void removeShort(ArrayList<String> words, int min) {
    for (int i = words.size() - 1; i >= 0; i--) {
        if (words.get(i).length() < min) {
            words.remove(i);
        }
    }
}''', '{S}\n// in main:\nArrayList<String> w = new ArrayList<String>();\nfor (String s : "a to cat tree by".split(" ")) w.add(s);\nremoveShort(w, 3);\nSystem.out.println(w);', '[cat, tree]')])

TOPICS['grid'] = dict(
 notes=[('Lengths and loop headers', r'''<div class="scroll-x"><table class="cmp">
<tr><th>For <code>int[][] g = new int[3][5];</code></th><th>Value or code</th></tr>
<tr><td>Number of rows</td><td><code>g.length</code> is 3</td></tr>
<tr><td>Number of columns</td><td><code>g[0].length</code> is 5</td></tr>
<tr><td>Last element</td><td><code>g[g.length - 1][g[0].length - 1]</code></td></tr>
<tr><td>Row-major</td><td>outer loop rows, inner loop columns</td></tr>
<tr><td>Column-major</td><td>outer loop columns, inner loop rows</td></tr>
<tr><td>Main diagonal (square grid)</td><td><code>g[i][i]</code></td></tr>
<tr><td>Other diagonal</td><td><code>g[i][g.length - 1 - i]</code></td></tr>
</table></div>''')],
 examples=[
  ('Row-major versus column-major order', r'''int[][] g = { {1, 2, 3}, {4, 5, 6} };
for (int r = 0; r < g.length; r++) {
    for (int c = 0; c < g[0].length; c++) System.out.print(g[r][c]);
}
System.out.println();
for (int c = 0; c < g[0].length; c++) {
    for (int r = 0; r < g.length; r++) System.out.print(g[r][c]);
}''', 'The access is still g[row][column]. Only the loop order changes.'),
  ('One row is an ordinary array', r'''int[][] g = { {2, 7}, {9, 4}, {6, 1} };
for (int[] row : g) {
    int sum = 0;
    for (int v : row) sum += v;
    System.out.println(sum);
}''', 'In a for-each over a 2D array, each item is a whole row of type int[].')],
 fixes=[
  ('for (int c = 0; c < g.length; c++)        // that is the row count', 'for (int c = 0; c < g[0].length; c++)', 'The two lengths differ whenever the grid is not square.'),
  ('int total = 0;\nfor (int r = 0; r < g.length; r++) {\n    for (int c = 0; c < g[0].length; c++) total += g[r][c];\n    System.out.println(total);          // running total, not a row sum\n}', 'for (int r = 0; r < g.length; r++) {\n    int rowSum = 0;\n    for (int c = 0; c < g[0].length; c++) rowSum += g[r][c];\n    System.out.println(rowSum);\n}', 'Declare the per-row total inside the outer loop so it restarts for each row.')],
 quiz=[
  ('What is printed?', 'int[][] g = { {1, 2, 3}, {4, 5, 6} };\nSystem.out.println(g.length + " " + g[0].length);', ['2 3', '3 2', '6 3', '2 6'], '2 rows of 3 columns.'),
  ('What is printed?', 'int[][] g = new int[3][3];\nfor (int r = 0; r < 3; r++)\n    for (int c = 0; c < 3; c++)\n        g[r][c] = r * c;\nSystem.out.println(g[2][1] + g[2][2]);', ['6', '24', '4', '8'], '2*1 + 2*2 is 6.'),
  ('What is printed?', 'int[][] g = { {5, 6}, {7, 8} };\nint s = 0;\nfor (int i = 0; i < g.length; i++) s += g[i][g.length - 1 - i];\nSystem.out.println(s);', ['13', '14', '12', '26'], 'The other diagonal is g[0][1] and g[1][0]: 6 + 7.')],
 practice=[
  ('Column sum', 'e', 'Write <code>public static int colSum(int[][] g, int col)</code>.', None,
   r'''public static int colSum(int[][] g, int col) {
    int sum = 0;
    for (int r = 0; r < g.length; r++) {
        sum += g[r][col];
    }
    return sum;
}''', '{S}\n// in main:\nint[][] g = { {1, 2}, {3, 4}, {5, 6} };\nSystem.out.println(colSum(g, 1));', '12'),
  ('Count the neighbours', 'm', 'Write <code>public static int neighbours(boolean[][] g, int r, int c)</code> that counts true cells directly above, below, left and right.', 'Check the bound before you read the cell.',
   r'''public static int neighbours(boolean[][] g, int r, int c) {
    int count = 0;
    if (r > 0 && g[r - 1][c]) count++;
    if (r < g.length - 1 && g[r + 1][c]) count++;
    if (c > 0 && g[r][c - 1]) count++;
    if (c < g[0].length - 1 && g[r][c + 1]) count++;
    return count;
}''', '{S}\n// in main:\nboolean[][] g = { {true, true}, {false, true} };\nSystem.out.println(neighbours(g, 0, 0) + " " + neighbours(g, 0, 1));', '1 2')])

TOPICS['data'] = dict(
 notes=[('Reading a file: what each call does', r'''<div class="scroll-x"><table class="cmp">
<tr><th>Code</th><th>Meaning</th></tr>
<tr><td><code>new Scanner(new File("scores.txt"))</code></td><td>Opens the file. The method needs <code>throws IOException</code>.</td></tr>
<tr><td><code>hasNext()</code></td><td>Is there anything left?</td></tr>
<tr><td><code>nextInt()</code>, <code>nextDouble()</code>, <code>nextBoolean()</code></td><td>Read the next value of that type</td></tr>
<tr><td><code>next()</code></td><td>Reads one word</td></tr>
<tr><td><code>nextLine()</code></td><td>Reads the rest of the line</td></tr>
<tr><td><code>close()</code></td><td>Releases the file</td></tr>
</table></div>''')],
 examples=[
  ('The same reading loop works on a String', r'''Scanner in = new Scanner("72 95 88");
int total = 0;
int n = 0;
while (in.hasNext()) {
    total += in.nextInt();
    n++;
}
in.close();
System.out.println(total + " " + n);
System.out.println((double) total / n);''', 'A Scanner can read from text as well as from a file, which makes it easy to test your loop.'),
  ('Wrapper classes convert automatically', r'''ArrayList<Integer> nums = new ArrayList<Integer>();
nums.add(7);
int x = nums.get(0) + 1;
System.out.println(x);
System.out.println(Integer.parseInt("40") + 2);
System.out.println("40" + 2);''', 'Autoboxing turns 7 into an Integer on the way in, and unboxing turns it back into an int for the addition.')],
 fixes=[
  ('int total = 0;\nwhile (in.hasNext()) {\n    total += Integer.parseInt(in.next()) + in.nextInt();   // reads two values\n}', 'while (in.hasNext()) {\n    total += in.nextInt();\n}', 'Every call to next or nextInt consumes a value. Read once per value and store it if you need it twice.')],
 quiz=[
  ('What is printed?', 'Scanner in = new Scanner("a,b,c");\nSystem.out.println(in.nextLine().split(",").length);', ['3', '5', '1', '2'], 'split(",") gives a, b and c.'),
  ('Which is a privacy concern with a data set?', None, ['It contains names with home addresses', 'It is stored in a text file', 'It has many rows', 'It uses commas between values'], 'Information that identifies a person must be protected.'),
  ('A survey collected only from one school club is used to describe all teenagers. The main problem is…', None, ['the sample is biased', 'the file is too small to open', 'the data has the wrong type', 'the loop will not end'], 'The group asked does not represent the group described.')],
 practice=[
  ('Best score from lines', 'm', 'Each element of <code>String[] rows</code> looks like <code>"Ana,91"</code>. Write <code>public static String topName(String[] rows)</code> returning the name with the highest score.', 'Split each row, parse the number, and keep the best so far.',
   r'''public static String topName(String[] rows) {
    String bestName = "";
    int best = Integer.MIN_VALUE;
    for (String row : rows) {
        String[] parts = row.split(",");
        int score = Integer.parseInt(parts[1]);
        if (score > best) {
            best = score;
            bestName = parts[0];
        }
    }
    return bestName;
}''', '{S}\n// in main:\nString[] r = {"Ana,91", "Ben,97", "Cy,80"};\nSystem.out.println(topName(r));', 'Ben')])

TOPICS['recursion'] = dict(
 notes=[('How to trace any recursive call', r'''<ol><li>Find the <b>base case</b>: the input that returns without calling itself.</li><li>Write one line per call, going down, until you reach the base case.</li><li>Fill in the return values going back <b>up</b>.</li><li>Check that each call moves closer to the base case. If not, you get a <code>StackOverflowError</code>.</li></ol><p>The exam asks you to trace recursion. It does not ask you to write it in the free-response section.</p>''')],
 examples=[
  ('Printing before and after the call', r'''public static void count(int n) {
    if (n == 0) return;
    System.out.print(n + " ");
    count(n - 1);
    System.out.print(n + " ");
}
// in main:
count(3);''', 'The first print runs on the way down (3 2 1). The second runs on the way back up (1 2 3).'),
  ('Sum of digits', r'''public static int digits(int n) {
    if (n < 10) return n;
    return n % 10 + digits(n / 10);
}
// in main:
System.out.println(digits(4821));''', '1 + digits(482), then 2 + digits(48), then 8 + digits(4). Total 15.'),
  ('Reversing a String', r'''public static String flip(String s) {
    if (s.length() <= 1) return s;
    return flip(s.substring(1)) + s.substring(0, 1);
}
// in main:
System.out.println(flip("star"));''', 'Flip the tail, then put the first letter at the end.')],
 fixes=[
  ('public static int sum(int n) {\n    return n + sum(n - 1);        // no base case\n}', 'public static int sum(int n) {\n    if (n <= 0) return 0;\n    return n + sum(n - 1);\n}', 'Without a base case the calls never stop.')],
 quiz=[
  ('What is returned by g(5)?', 'public static int g(int n) {\n    if (n <= 1) return 1;\n    return n + g(n - 2);\n}\n// in main:\nSystem.out.println(g(5));', ['9', '15', '8', '6'], '5 + g(3), 3 + g(1), 1. Total 9.'),
  ('What is printed?', 'public static void h(int n) {\n    if (n > 0) {\n        h(n / 2);\n        System.out.print(n % 2);\n    }\n}\n// in main:\nh(6);', ['110', '011', '101', '6'], 'The calls are h(6), h(3), h(1). Printing on the way up gives 1, 1, 0: 6 in binary.'),
  ('How many times is p called in total for p(4)?', 'public static int p(int n) {\n    if (n == 0) return 1;\n    return p(n - 1) * 2;\n}', ['5', '4', '1', '16'], 'p(4), p(3), p(2), p(1), p(0).')],
 practice=[
  ('Power by recursion', 'e', 'Write <code>public static int power(int base, int exp)</code> for exp &ge; 0 without a loop.', 'What is anything to the power 0?',
   r'''public static int power(int base, int exp) {
    if (exp == 0) return 1;
    return base * power(base, exp - 1);
}''', '{S}\n// in main:\nSystem.out.println(power(3, 4) + " " + power(5, 0));', '81 1')])

# ------------------------------------------------------------------ college prep
TOPICS['inheritance'] = dict(
 examples=[
  ('A subclass adds to what it inherits', r'''public static class Vehicle {
    private int wheels;
    public Vehicle(int w) { wheels = w; }
    public int getWheels() { return wheels; }
}
public static class Bike extends Vehicle {
    public Bike() { super(2); }
    public String ring() { return "Ding"; }
}
// in main:
Bike b = new Bike();
System.out.println(b.getWheels() + " " + b.ring());''', 'Bike reuses getWheels from Vehicle. super(2) lets the parent set up its own private data.')],
 fixes=[],
 quiz=[
  ('A subclass can use a private field of its parent…', None, ['only through the parent\'s public or protected methods', 'directly by name', 'never, in any way', 'only inside main'], 'The field is part of the object but hidden from the child\'s code.'),
  ('Which keyword calls the parent constructor?', None, ['super', 'this', 'parent', 'extends'], 'It must be the first statement in the child constructor.')],
 practice=[])

TOPICS['polymorphism'] = dict(
 examples=[
  ('One array, different behaviour', r'''public static class Shape {
    public String name() { return "shape"; }
}
public static class Circle extends Shape {
    @Override
    public String name() { return "circle"; }
}
// in main:
Shape[] all = { new Shape(), new Circle() };
for (Shape s : all) System.out.print(s.name() + " ");''', 'The variable type is Shape both times. The object decides which method runs.')],
 fixes=[],
 quiz=[
  ('Which decides the overridden method that runs?', None, ['The object\'s actual type, at run time', 'The variable\'s declared type', 'The order the classes are written', 'The return type'], 'This is dynamic dispatch.')],
 practice=[])

TOPICS['abstraction'] = dict(
 examples=[
  ('An interface is a promise', r'''interface Greeter {
    String greet(String name);
}
public static class Polite implements Greeter {
    public String greet(String name) { return "Good day, " + name; }
}
// in main:
Greeter g = new Polite();
System.out.println(g.greet("Sam"));''', 'Code that uses a Greeter does not care which class provides the greeting.')],
 fixes=[],
 quiz=[
  ('Which can you create with new?', None, ['A concrete class that implements an interface', 'An interface', 'An abstract class', 'An abstract method'], 'Only complete classes can be instantiated.')],
 practice=[])
