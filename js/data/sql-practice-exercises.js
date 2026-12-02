/** Practice exercises — ordered by topic (basics → joins → advanced → interview). */
export const practiceTopics = [
  {
    id: "basics",
    step: 1,
    label: "SQL basics",
    hint: "Work top to bottom: SELECT → WHERE → sort → group → aggregates",
  },
  {
    id: "joins",
    step: 2,
    label: "Joins",
    hint: "Combine Customers and Orders",
  },
  {
    id: "advanced",
    step: 3,
    label: "Advanced SQL",
    hint: "LIKE, dates, CASE, subqueries, CTEs, windows",
  },
  {
    id: "interview",
    step: 4,
    label: "Interview drills",
    hint: "Most-asked patterns (optional filter in sidebar)",
  },
];

export const exercises = [
  // ── 1 · SQL basics ──
  {
    id: "fund-01-select",
    topic: "basics",
    title: "SELECT — fetch data",
    concept: "SELECT reads columns from a table. Start with * or name specific columns.",
    diagram: "select-flow",
    task: "Return all columns for every row in the **Orders** table.",
    starter: "SELECT ",
    solution: "SELECT * FROM Orders;",
    hint: "SELECT * FROM Orders;",
  },
  {
    id: "fund-02-where",
    topic: "basics",
    title: "WHERE — filter rows",
    concept: "WHERE runs before grouping; only matching rows continue to SELECT.",
    diagram: "where-filter",
    task: "List **CustomerName** and **City** for customers in **Sweden**.",
    starter: "SELECT CustomerName, City FROM Customers\nWHERE ",
    solution: "SELECT CustomerName, City FROM Customers WHERE Country = 'Sweden';",
  },
  {
    id: "fund-03-order-by",
    topic: "basics",
    title: "ORDER BY — sort ASC / DESC",
    concept: "ORDER BY sorts the final rowset. DEFAULT is ascending (ASC).",
    diagram: "select-flow",
    task: "Show **CustomerName** and **City**, sorted by **City Z→A** (DESC).",
    starter: "SELECT CustomerName, City FROM Customers\nORDER BY City ",
    solution: "SELECT CustomerName, City FROM Customers ORDER BY City DESC;",
  },
  {
    id: "fund-04-group-by",
    topic: "basics",
    title: "GROUP BY — group rows",
    concept: "GROUP BY collapses rows that share the same key into one group.",
    diagram: "group-by",
    task: "For each **Country**, show how many customers live there (column **CustomerCount**).",
    starter: "SELECT Country, COUNT(*) AS CustomerCount\nFROM Customers\n",
    solution: "SELECT Country, COUNT(*) AS CustomerCount FROM Customers GROUP BY Country ORDER BY CustomerCount DESC;",
  },
  {
    id: "fund-05-having",
    topic: "basics",
    title: "HAVING — filter groups",
    concept: "HAVING filters after GROUP BY. WHERE filters individual rows before grouping.",
    diagram: "group-by",
    task: "Countries that have **more than one** customer.",
    starter: "SELECT Country, COUNT(*) AS Cnt\nFROM Customers\nGROUP BY Country\nHAVING ",
    solution: "SELECT Country, COUNT(*) AS Cnt FROM Customers GROUP BY Country HAVING COUNT(*) > 1;",
  },
  {
    id: "fund-06-distinct",
    topic: "basics",
    title: "DISTINCT — unique values",
    concept: "DISTINCT removes duplicate values in the selected column list.",
    diagram: "distinct",
    task: "List each **EmployeeID** that appears on an order (no duplicates), sorted ascending.",
    starter: "SELECT DISTINCT ",
    solution: "SELECT DISTINCT EmployeeID FROM Orders ORDER BY EmployeeID;",
  },
  {
    id: "fund-07-limit",
    topic: "basics",
    title: "LIMIT — top rows (TOP)",
    concept: "LIMIT N keeps the first N rows after sort. SQL Server uses TOP N instead.",
    diagram: "select-flow",
    task: "The **3 most recent** orders (latest **OrderDate** first). Return OrderID, OrderDate.",
    starter: "SELECT OrderID, OrderDate FROM Orders\nORDER BY OrderDate DESC\n",
    solution: "SELECT OrderID, OrderDate FROM Orders ORDER BY OrderDate DESC LIMIT 3;",
  },
  {
    id: "fund-08-aggregates",
    topic: "basics",
    title: "Aggregates — COUNT, SUM, AVG, MIN, MAX",
    concept: "One row summary: COUNT rows, MIN/MAX extremes, AVG/SUM numeric totals.",
    diagram: "aggregate",
    task: "Single result row: **total orders**, **earliest** OrderDate, **latest** OrderDate, **average** EmployeeID (rounded).",
    starter: "SELECT COUNT(*) AS TotalOrders,\n  MIN(OrderDate) AS FirstOrder,\n  MAX(OrderDate) AS LastOrder,\n  ROUND(AVG(EmployeeID), 1) AS AvgEmployee\nFROM Orders",
    solution: `SELECT COUNT(*) AS TotalOrders,
  MIN(OrderDate) AS FirstOrder,
  MAX(OrderDate) AS LastOrder,
  ROUND(AVG(EmployeeID), 1) AS AvgEmployee
FROM Orders;`,
    hint: "All aggregates in one SELECT without GROUP BY.",
  },

  // ── SQL joins (interview priority) ──
  {
    id: "join-01-inner",
    topic: "joins",
    title: "INNER JOIN — matching rows",
    concept: "Only rows with a match on both sides. Unmatched customers or orders are dropped.",
    diagram: "join-inner",
    task: "CustomerName and OrderID for every order that has a valid customer (inner join).",
    starter: "SELECT c.CustomerName, o.OrderID\nFROM Customers c\nINNER JOIN Orders o ON ",
    solution: `SELECT c.CustomerName, o.OrderID
FROM Customers c
INNER JOIN Orders o ON c.CustomerID = o.CustomerID
ORDER BY o.OrderID;`,
  },
  {
    id: "join-02-left",
    topic: "joins",
    title: "LEFT JOIN — all left + matches",
    concept: "All rows from the left table; NULLs on the right when there is no match.",
    diagram: "join-left",
    task: "Every customer’s **CustomerName** and **OrderID** (NULL OrderID if no orders).",
    starter: "SELECT c.CustomerName, o.OrderID\nFROM Customers c\nLEFT JOIN Orders o ON ",
    solution: `SELECT c.CustomerName, o.OrderID
FROM Customers c
LEFT JOIN Orders o ON c.CustomerID = o.CustomerID
ORDER BY c.CustomerName, o.OrderID;`,
  },
  {
    id: "join-03-right",
    topic: "joins",
    title: "RIGHT JOIN — all right + matches",
    concept: "SQLite has no RIGHT JOIN keyword — use LEFT JOIN with tables swapped (same result).",
    diagram: "join-right",
    task: "Every **OrderID** with **CustomerName** (SQLite: FROM Orders o LEFT JOIN Customers c).",
    starter: "SELECT o.OrderID, c.CustomerName\nFROM Orders o\nLEFT JOIN Customers c ON ",
    solution: `SELECT o.OrderID, c.CustomerName
FROM Orders o
LEFT JOIN Customers c ON c.CustomerID = o.CustomerID
ORDER BY o.OrderID;`,
    hint: "RIGHT JOIN ≈ swap tables and use LEFT JOIN.",
  },
  {
    id: "join-04-full",
    topic: "joins",
    title: "FULL OUTER JOIN — all from both",
    concept: "All customers and all orders; NULL where no match. SQLite: UNION of two LEFT joins.",
    diagram: "join-full",
    task: "CustomerName and OrderID for **all** customers and **all** orders (include orphans on either side).",
    starter: "SELECT c.CustomerName, o.OrderID\nFROM Customers c\nLEFT JOIN Orders o ON c.CustomerID = o.CustomerID\nUNION\nSELECT c.CustomerName, o.OrderID\nFROM Orders o\nLEFT JOIN Customers c ON ",
    solution: `SELECT c.CustomerName, o.OrderID
FROM Customers c
LEFT JOIN Orders o ON c.CustomerID = o.CustomerID
UNION
SELECT c.CustomerName, o.OrderID
FROM Orders o
LEFT JOIN Customers c ON c.CustomerID = o.CustomerID
ORDER BY CustomerName, OrderID;`,
    hint: "UNION removes duplicate matches; both LEFT arms add unmatched sides.",
  },
  {
    id: "join-05-self",
    topic: "joins",
    title: "SELF JOIN — table to itself",
    concept: "Alias the same table twice to compare rows (e.g. pairs in the same country).",
    diagram: "join-self",
    task: "Pairs of **different** customers in the **same Country** (CustomerID A < B). Show Country, NameA, NameB.",
    starter: "SELECT a.Country, a.CustomerName AS NameA, b.CustomerName AS NameB\nFROM Customers a\nJOIN Customers b ON ",
    solution: `SELECT a.Country, a.CustomerName AS NameA, b.CustomerName AS NameB
FROM Customers a
JOIN Customers b ON a.Country = b.Country AND a.CustomerID < b.CustomerID
ORDER BY a.Country, NameA, NameB;`,
  },
  {
    id: "join-06-cross",
    topic: "joins",
    title: "CROSS JOIN — cartesian product",
    concept: "Every row from A combined with every row from B — use carefully (often with WHERE).",
    diagram: "join-cross",
    task: "For **CustomerID = 1** only: list CustomerName with **every** OrderID (CROSS JOIN + filter).",
    starter: "SELECT c.CustomerName, o.OrderID\nFROM Customers c\nCROSS JOIN Orders o\nWHERE ",
    solution: `SELECT c.CustomerName, o.OrderID
FROM Customers c
CROSS JOIN Orders o
WHERE c.CustomerID = 1
ORDER BY o.OrderID;`,
    hint: "Without WHERE, CROSS JOIN would be 10 × 19 rows.",
  },

  // ── 3 · Advanced SQL ──
  {
    id: "adv-like",
    topic: "advanced",
    title: "LIKE — pattern search",
    concept: "% matches any characters; use for partial name search.",
    diagram: "where-filter",
    task: "Find customers whose name contains the word Market.",
    starter: "SELECT CustomerName FROM Customers WHERE CustomerName LIKE ",
    solution: "SELECT CustomerName FROM Customers WHERE CustomerName LIKE '%Market%';",
  },
  {
    id: "adv-date",
    topic: "advanced",
    title: "Filter by date range",
    concept: "Compare ISO dates as strings in SQLite (OrderDate >= '1998-01-01').",
    diagram: "where-filter",
    task: "All orders in year 1998 (on or after 1998-01-01 and before 1999).",
    starter: "SELECT OrderID, OrderDate FROM Orders WHERE ",
    solution: `SELECT OrderID, CustomerID, OrderDate
FROM Orders
WHERE OrderDate >= '1998-01-01' AND OrderDate < '1999-01-01'
ORDER BY OrderDate;`,
  },
  {
    id: "adv-case",
    topic: "advanced",
    title: "CASE — conditional columns",
    concept: "CASE creates labeled buckets in the result set.",
    diagram: "select-flow",
    task: "CustomerName, Country, and Region: 'Europe' for Germany/Sweden/Austria/Ireland, else 'Other'.",
    starter: "SELECT CustomerName, Country,\n  CASE ",
    solution: `SELECT CustomerName, Country,
  CASE
    WHEN Country IN ('Germany','Sweden','Austria','Ireland') THEN 'Europe'
    ELSE 'Other'
  END AS Region
FROM Customers;`,
  },
  {
    id: "adv-subquery",
    topic: "advanced",
    title: "IN subquery",
    concept: "Inner query returns a list for IN (...).",
    diagram: "schema",
    task: "Customer names that have at least one order.",
    starter: "SELECT CustomerName FROM Customers WHERE CustomerID IN (",
    solution: `SELECT CustomerName FROM Customers
WHERE CustomerID IN (SELECT DISTINCT CustomerID FROM Orders);`,
  },
  {
    id: "adv-cte",
    topic: "advanced",
    title: "CTE (WITH)",
    concept: "Named subquery for readable multi-step SQL.",
    diagram: "group-by",
    task: "Customer names with 3+ orders using a WITH OrderCounts AS (...) CTE.",
    starter: "WITH OrderCounts AS (\n  SELECT CustomerID, COUNT(*) AS Cnt\n  FROM Orders\n  GROUP BY CustomerID\n)\n",
    solution: `WITH OrderCounts AS (
  SELECT CustomerID, COUNT(*) AS Cnt FROM Orders GROUP BY CustomerID
)
SELECT c.CustomerName, oc.Cnt
FROM Customers c
JOIN OrderCounts oc ON c.CustomerID = oc.CustomerID
WHERE oc.Cnt >= 3
ORDER BY oc.Cnt DESC;`,
  },
  {
    id: "adv-window",
    topic: "advanced",
    title: "ROW_NUMBER window",
    concept: "Window functions compute per partition without collapsing rows.",
    diagram: "group-by",
    task: "Each order with ROW_NUMBER() per customer ordered by OrderDate.",
    starter: "SELECT OrderID, CustomerID, OrderDate,\n  ROW_NUMBER() OVER (",
    solution: `SELECT OrderID, CustomerID, OrderDate,
  ROW_NUMBER() OVER (PARTITION BY CustomerID ORDER BY OrderDate) AS OrderSeq
FROM Orders;`,
  },

  // ── 4 · Interview drills ──
  {
    id: "int-01",
    topic: "interview",
    title: "Top 3 customers by order count",
    concept: "Classic ‘top N’ — GROUP BY + ORDER BY + LIMIT (or RANK in advanced interviews).",
    diagram: "group-by",
    task: "Return CustomerName and order count for the **top 3** customers with the most orders.",
    starter: "SELECT c.CustomerName, COUNT(*) AS OrderCount\nFROM Customers c\nJOIN Orders o ON ",
    solution: `SELECT c.CustomerName, COUNT(*) AS OrderCount
FROM Customers c
JOIN Orders o ON c.CustomerID = o.CustomerID
GROUP BY c.CustomerID, c.CustomerName
ORDER BY OrderCount DESC
LIMIT 3;`,
    hint: "JOIN → GROUP BY customer → ORDER BY count DESC → LIMIT 3",
  },
  {
    id: "int-02",
    topic: "interview",
    title: "Customer with most orders",
    concept: "Often asked as ‘highest salary’ — here: max order count.",
    diagram: "aggregate",
    task: "Single row: customer name who placed the **maximum** number of orders.",
    starter: "SELECT c.CustomerName, COUNT(*) AS Cnt\nFROM Customers c\nJOIN Orders o ON c.CustomerID = o.CustomerID\nGROUP BY c.CustomerID, c.CustomerName\n",
    solution: `SELECT c.CustomerName, COUNT(*) AS Cnt
FROM Customers c
JOIN Orders o ON c.CustomerID = o.CustomerID
GROUP BY c.CustomerID, c.CustomerName
ORDER BY Cnt DESC
LIMIT 1;`,
  },
  {
    id: "int-03",
    topic: "interview",
    title: "Customers with zero orders",
    concept: "Very common: LEFT JOIN + WHERE right side IS NULL.",
    diagram: "join-left",
    task: "List CustomerID and CustomerName for customers who **never** ordered.",
    starter: "SELECT c.CustomerID, c.CustomerName\nFROM Customers c\nLEFT JOIN Orders o ON ",
    solution: `SELECT c.CustomerID, c.CustomerName
FROM Customers c
LEFT JOIN Orders o ON c.CustomerID = o.CustomerID
WHERE o.OrderID IS NULL;`,
  },
  {
    id: "int-04",
    topic: "interview",
    title: "Order count per country",
    concept: "JOIN parent attributes to child facts, then GROUP BY.",
    diagram: "join-inner",
    task: "Show **Country** and total **number of orders** from customers in that country (only countries with orders).",
    starter: "SELECT c.Country, COUNT(o.OrderID) AS TotalOrders\nFROM Customers c\n",
    solution: `SELECT c.Country, COUNT(o.OrderID) AS TotalOrders
FROM Customers c
JOIN Orders o ON c.CustomerID = o.CustomerID
GROUP BY c.Country
ORDER BY TotalOrders DESC;`,
  },
  {
    id: "int-05",
    topic: "interview",
    title: "Employee with most orders handled",
    concept: "GROUP BY a foreign key column (EmployeeID).",
    diagram: "group-by",
    task: "Which **EmployeeID** processed the most orders? Return EmployeeID and order count.",
    starter: "SELECT EmployeeID, COUNT(*) AS Cnt FROM Orders\n",
    solution: `SELECT EmployeeID, COUNT(*) AS Cnt
FROM Orders
GROUP BY EmployeeID
ORDER BY Cnt DESC
LIMIT 1;`,
  },
  {
    id: "int-06",
    topic: "interview",
    title: "Second-highest order volume customer",
    concept: "‘2nd highest salary’ pattern: ORDER BY + LIMIT 1 OFFSET 1, or subquery.",
    diagram: "group-by",
    task: "Customer name with the **second-highest** number of orders (not the top one).",
    starter: "SELECT c.CustomerName, COUNT(*) AS Cnt\nFROM Customers c\nJOIN Orders o ON c.CustomerID = o.CustomerID\nGROUP BY c.CustomerID, c.CustomerName\nORDER BY Cnt DESC\n",
    solution: `SELECT c.CustomerName, COUNT(*) AS Cnt
FROM Customers c
JOIN Orders o ON c.CustomerID = o.CustomerID
GROUP BY c.CustomerID, c.CustomerName
ORDER BY Cnt DESC
LIMIT 1 OFFSET 1;`,
    hint: "SQLite: LIMIT 1 OFFSET 1 after sorting by count DESC",
  },
  {
    id: "int-07",
    topic: "interview",
    title: "Latest order date per customer",
    concept: "MAX(OrderDate) with GROUP BY — classic reporting question.",
    diagram: "aggregate",
    task: "Each CustomerName with their **most recent** OrderDate (customers who have ordered).",
    starter: "SELECT c.CustomerName, MAX(o.OrderDate) AS LastOrder\nFROM Customers c\nJOIN Orders o ON ",
    solution: `SELECT c.CustomerName, MAX(o.OrderDate) AS LastOrder
FROM Customers c
JOIN Orders o ON c.CustomerID = o.CustomerID
GROUP BY c.CustomerID, c.CustomerName
ORDER BY LastOrder DESC;`,
  },
  {
    id: "int-08",
    topic: "interview",
    title: "EXISTS vs IN",
    concept: "Interviewers ask difference — EXISTS often performs well for ‘has related rows’.",
    diagram: "schema",
    task: "Customer names that **have at least one order**, using `EXISTS` (not IN).",
    starter: "SELECT CustomerName FROM Customers c\nWHERE EXISTS (",
    solution: `SELECT CustomerName
FROM Customers c
WHERE EXISTS (
  SELECT 1 FROM Orders o WHERE o.CustomerID = c.CustomerID
);`,
  },
  {
    id: "int-09",
    topic: "interview",
    title: "Orders in year 1997 only",
    concept: "Date range filter on a hot column.",
    diagram: "where-filter",
    task: "Count how many orders were placed in **1997** (single number).",
    starter: "SELECT COUNT(*) FROM Orders WHERE ",
    solution: `SELECT COUNT(*) AS OrdersIn1997
FROM Orders
WHERE OrderDate >= '1997-01-01' AND OrderDate < '1998-01-01';`,
  },
  {
    id: "int-10",
    topic: "interview",
    title: "NULL handling (PostalCode)",
    concept: "IS NULL / COALESCE — data quality interviews.",
    diagram: "where-filter",
    task: "List CustomerName and City where **PostalCode IS NULL**.",
    starter: "SELECT CustomerName, City FROM Customers WHERE ",
    solution: `SELECT CustomerName, City
FROM Customers
WHERE PostalCode IS NULL;`,
  },
  {
    id: "int-11",
    topic: "interview",
    title: "Germany OR USA customers",
    concept: "OR + IN are interchangeable; know both.",
    diagram: "where-filter",
    task: "CustomerName and Country where country is **Germany or USA**.",
    starter: "SELECT CustomerName, Country FROM Customers WHERE ",
    solution: `SELECT CustomerName, Country
FROM Customers
WHERE Country IN ('Germany', 'USA');`,
  },
  {
    id: "int-12",
    topic: "interview",
    title: "HAVING average orders per group",
    concept: "Countries whose customers average > X orders — advanced HAVING.",
    diagram: "group-by",
    task: "Countries where the **average** orders per customer (who ordered) is **greater than 2**.",
    starter: "SELECT c.Country, AVG(o.cnt) AS AvgOrders\nFROM (\n  SELECT CustomerID, COUNT(*) AS cnt FROM Orders GROUP BY CustomerID\n) o\nJOIN Customers c ON ",
    solution: `SELECT c.Country, AVG(order_counts.cnt) AS AvgOrders
FROM (
  SELECT CustomerID, COUNT(*) AS cnt FROM Orders GROUP BY CustomerID
) order_counts
JOIN Customers c ON order_counts.CustomerID = c.CustomerID
GROUP BY c.Country
HAVING AVG(order_counts.cnt) > 2;`,
  },
  {
    id: "int-13",
    topic: "interview",
    title: "Orders per month (1998)",
    concept: "GROUP BY month — strftime in SQLite; DATE_TRUNC in PostgreSQL.",
    diagram: "group-by",
    task: "In **1998**, count orders **per month** (show month label and count).",
    starter: "SELECT strftime('%Y-%m', OrderDate) AS Month, COUNT(*) AS Cnt\nFROM Orders\nWHERE ",
    solution: `SELECT strftime('%Y-%m', OrderDate) AS Month, COUNT(*) AS Cnt
FROM Orders
WHERE OrderDate >= '1998-01-01' AND OrderDate < '1999-01-01'
GROUP BY strftime('%Y-%m', OrderDate)
ORDER BY Month;`,
  },
  {
    id: "int-14",
    topic: "interview",
    title: "Self-comparison: customers with 5+ orders",
    concept: "Filtering groups — ties to SDET data validation (heavy users).",
    diagram: "group-by",
    task: "CustomerName for customers with **5 or more** orders.",
    starter: "SELECT c.CustomerName, COUNT(*) AS Cnt\nFROM Customers c\nJOIN Orders o ON c.CustomerID = o.CustomerID\nGROUP BY c.CustomerID, c.CustomerName\nHAVING ",
    solution: `SELECT c.CustomerName, COUNT(*) AS Cnt
FROM Customers c
JOIN Orders o ON c.CustomerID = o.CustomerID
GROUP BY c.CustomerID, c.CustomerName
HAVING COUNT(*) >= 5;`,
  },
  {
    id: "int-15",
    topic: "interview",
    title: "Percentage share by employee",
    concept: "Window SUM() OVER () for % of total — frequent analytics question.",
    diagram: "group-by",
    task: "For each EmployeeID: order count and **percentage** of all orders (round to 1 decimal).",
    starter: "SELECT EmployeeID, COUNT(*) AS Cnt,\n  ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 1) AS Pct\nFROM Orders\n",
    solution: `SELECT EmployeeID,
  COUNT(*) AS Cnt,
  ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 1) AS Pct
FROM Orders
GROUP BY EmployeeID
ORDER BY Cnt DESC;`,
    hint: "SUM(COUNT(*)) OVER () = grand total in SQLite with GROUP BY",
  },
];

export const diagramHtml = {
  schema: `
    <div class="viz schema-viz">
      <div class="entity customers">
        <strong>Customers</strong>
        <small>PK: CustomerID</small>
        <ul><li>CustomerName</li><li>City</li><li>Country …</li></ul>
      </div>
      <div class="rel">1 ──&lt; <em>many</em></div>
      <div class="entity orders">
        <strong>Orders</strong>
        <small>PK: OrderID · FK: CustomerID</small>
        <ul><li>OrderDate</li><li>EmployeeID …</li></ul>
      </div>
    </div>`,
  "select-flow": `
    <div class="viz pipeline">
      <div class="step">Table</div><span>→</span>
      <div class="step active">SELECT cols</div><span>→</span>
      <div class="step">WHERE (optional)</div><span>→</span>
      <div class="step">ORDER BY (optional)</div><span>→</span>
      <div class="step result">Result set</div>
    </div>`,
  "where-filter": `
    <div class="viz filter-viz">
      <div class="rows all"><span>Row</span><span>Row</span><span>Row</span><span>Row</span><span>Row</span></div>
      <p class="viz-label">All rows in table</p>
      <div class="arrow-down">WHERE Country = 'Germany'</div>
      <div class="rows filtered"><span class="keep">Row</span><span class="keep">Row</span></div>
      <p class="viz-label">Only matching rows returned</p>
    </div>`,
  distinct: `
    <div class="viz distinct-viz">
      <p>Germany, UK, Germany, Sweden → <strong>DISTINCT</strong> → Germany, UK, Sweden</p>
    </div>`,
  aggregate: `
    <div class="viz aggregate-viz">
      <div class="many">10 customer rows</div>
      <div class="arrow-down">COUNT(*)</div>
      <div class="one">1 row → 10</div>
    </div>`,
  "group-by": `
    <div class="viz group-viz">
      <div class="buckets">
        <div class="bucket"><em>Customer 1</em><br>■■■■■ 5 orders</div>
        <div class="bucket"><em>Customer 20</em><br>■■■■■■ 6 orders</div>
        <div class="bucket"><em>Customer 5</em><br>■■ 2 orders</div>
      </div>
      <p class="viz-label">GROUP BY CustomerID → one summary row per group</p>
    </div>`,
  "join-inner": `
    <div class="viz join-viz">
      <svg viewBox="0 0 320 120" width="100%" height="120" aria-label="Inner join">
        <circle cx="110" cy="60" r="50" fill="rgba(31,111,235,0.25)" stroke="#1f6feb" stroke-width="2"/>
        <circle cx="210" cy="60" r="50" fill="rgba(137,87,229,0.25)" stroke="#8957e5" stroke-width="2"/>
        <text x="75" y="65" font-size="12" fill="#333">Customers</text>
        <text x="175" y="65" font-size="12" fill="#333">Orders</text>
        <ellipse cx="160" cy="60" rx="28" ry="42" fill="rgba(35,134,54,0.45)" stroke="#238636"/>
        <text x="148" y="64" font-size="11" fill="#fff">match</text>
      </svg>
      <p class="viz-label">INNER JOIN = only rows that exist on <strong>both</strong> sides</p>
    </div>`,
  "join-left": `
    <div class="viz join-viz">
      <svg viewBox="0 0 320 120" width="100%" height="120" aria-label="Left join">
        <circle cx="110" cy="60" r="50" fill="rgba(31,111,235,0.35)" stroke="#1f6feb" stroke-width="2"/>
        <circle cx="210" cy="60" r="50" fill="rgba(137,87,229,0.15)" stroke="#8957e5" stroke-width="2"/>
        <text x="75" y="65" font-size="12" fill="#333">Customers</text>
        <text x="175" y="65" font-size="12" fill="#333">Orders</text>
        <path d="M 60 60 A 50 50 0 0 1 160 60 L 160 18 A 50 50 0 0 0 60 18 Z" fill="rgba(35,134,54,0.35)" stroke="#238636"/>
        <text x="95" y="64" font-size="10" fill="#333">all + matches</text>
      </svg>
      <p class="viz-label">LEFT JOIN = all customers + order cols (NULL if no order)</p>
    </div>`,
  "join-right": `
    <div class="viz join-viz">
      <p class="viz-label"><strong>RIGHT JOIN</strong> = all rows from the <em>right</em> table + matches from the left (swap tables ⇄ LEFT JOIN in SQLite)</p>
    </div>`,
  "join-full": `
    <div class="viz join-viz">
      <p class="viz-label"><strong>FULL OUTER</strong> = all from both; NULL where no match (often UNION of two LEFT JOINs)</p>
    </div>`,
  "join-self": `
    <div class="viz join-viz">
      <p class="viz-label"><strong>SELF JOIN</strong> = same table twice with different aliases (e.g. pairs in one country)</p>
    </div>`,
  "join-cross": `
    <div class="viz join-viz">
      <p class="viz-label"><strong>CROSS JOIN</strong> = every row × every row — filter with WHERE when needed</p>
    </div>`,
  "pk-fk": `
    <div class="viz schema-viz">
      <div class="entity customers">
        <strong>Customers</strong>
        <small>PK: CustomerID</small>
      </div>
      <div class="rel">PK ────&gt; FK</div>
      <div class="entity orders">
        <strong>Orders</strong>
        <small>FK: CustomerID → Customers</small>
      </div>
      <p class="viz-label" style="width:100%;text-align:center;">Referential integrity — no order for missing customer</p>
    </div>`,
  acid: `
    <div class="viz acid-viz" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:0.5rem;text-align:center;font-size:0.8rem;">
      <div style="background:#ddf4ff;padding:0.5rem;border-radius:8px;"><strong>A</strong>tomicity<br><small>All or nothing</small></div>
      <div style="background:#ddf4ff;padding:0.5rem;border-radius:8px;"><strong>C</strong>onsistency<br><small>Valid rules</small></div>
      <div style="background:#ddf4ff;padding:0.5rem;border-radius:8px;"><strong>I</strong>solation<br><small>No clash</small></div>
      <div style="background:#ddf4ff;padding:0.5rem;border-radius:8px;"><strong>D</strong>urability<br><small>Survives crash</small></div>
    </div>`,
};

/** Heading id in SQL Learn → diagram key (injected next to that section). */
export const learnLevelDiagrams = {
  schema: "schema",
  "level-1-basic-select": "select-flow",
  "level-2-where-filtering": "where-filter",
  "level-3-order-by-limit": "select-flow",
  "level-4-distinct": "distinct",
  "level-5-aggregates-single-result": "aggregate",
  "level-6-group-by-and-having": "group-by",
  "level-7-inner-join": "join-inner",
  "level-8-left-join-customers-with-zero-orders": "join-left",
};