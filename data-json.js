const data = 
{
    "title": "MySQL Quiz",
    "synopsis": "Test your knowledge of MySQL with this quiz! Answer the following questions to see how well you understand MySQL concepts, syntax, and best practices. Good luck!",
    "quizzes": [
        {
            "question": "What is MySQL?",
            "options": [
                "A programming language",
                "A database management system",
                "An operating system",
                "A web server"
            ],
            "answer": "A database management system"
        },
        {
            "question": "What does RDBMS stand for?",
            "options": [
                "Relational Database Management System",
                "Random Data Management System",
                "Real-time Database Management System",
                "Remote Database Management System"
            ],
            "answer": "Relational Database Management System"
        },
        {
            "question": "What is a Database Table?",
            "options": [
                "A collection of related data organized in rows and columns",
                "A type of SQL query",
                "A programming function",
                "A database management tool"
            ],
            "answer": "A collection of related data organized in rows and columns"
        },
        {
            "question": "What is a column in a database table?",
            "options": [
                "It holds a set of data values of a particular type",
                "A horizontal set of data values in a table",
                "A type of SQL query",
                "A database management tool"
            ],
            "answer": "It holds a set of data values of a particular type"
        },
        {
            "question": "What is a row in a database table?",
            "options": [
                "It holds each individual entry in a table",
                "A type of SQL query",
                "A database management tool",
                "A vertical set of data values in a table"
            ],
            "answer": "It holds each individual entry in a table"
        },
        {
            "question": "What is a Relational Database?",
            "options": [
                "A database that stores data in a non-relational format",
                "A database that organizes data into tables with relationships between them",
                "A type of SQL query",
                "A database management tool"
            ],
            "answer": "A database that organizes data into tables with relationships between them"
        },
        {
            "question": "What is SQL?",
            "options": [
                "standard language for dealing with Relational Databases",
                "A programming language",
                "An operating system",
                "A web server"
            ],
            "answer": "standard language for dealing with Relational Databases"
        },
        {
            "question": "Must you use capital letters when writing SQL queries?",
            "options": [
                "Yes, SQL is case-sensitive",
                "No, SQL is not case-sensitive",
                "Only for keywords",
                "Only for table names"
            ],
            "answer": "No, SQL is not case-sensitive"
        },
        {
            "question": "What does SELECT statement do in SQL?",
            "options": [
                "It retrieves data from a database",
                "It inserts data into a database",
                "It updates data in a database",
                "It deletes data from a database"
            ],
            "answer": "It retrieves data from a database"
        },
        {
            "question": "What does UPDATE statement do in SQL?",
            "options": [
                "It retrieves data from a database",
                "It inserts data into a database",
                "It updates data in a database",
                "It deletes data from a database"
            ],
            "answer": "It updates data in a database"
        },
        {
            "question": "What does DELETE statement do in SQL?",
            "options": [
                "It retrieves data from a database",
                "It inserts data into a database",
                "It updates data in a database",
                "It deletes data from a database"
            ],
            "answer": "It deletes data from a database"
        },
        {
            "question": "What does INSERT statement do in SQL?",
            "options": [
                "It retrieves data from a database",
                "It inserts data into a database",
                "It updates data in a database",
                "It deletes data from a database"
            ],
            "answer": "It inserts data into a database"
        },
        {
            "question": "What does CREATE DATABASE statement do in SQL?",
            "options": [
                "It creates a new database",
                "It deletes a database",
                "It updates a database",
                "It retrieves data from a database"
            ],
            "answer": "It creates a new database"
        },
        {
            "question": "What does ALTER DATABASE statement do in SQL?",
            "options": [
                "It creates a new database",
                "It deletes a database",
                "It updates the structure of an existing database",
                "It retrieves data from a database"
            ],
            "answer": "It updates the structure of an existing database"
        },
        {
            "question": "What does CREATE TABLE statement do in SQL?",
            "options": [
                "It creates a new table in the database",
                "It deletes a table from the database",
                "It updates the structure of an existing table",
                "It retrieves data from a table"
            ],
            "answer": "It creates a new table in the database"
        },
        {
            "question": "What does DROP TABLE statement do in SQL?",
            "options": [
                "It creates a new table in the database",
                "It deletes a table from the database",
                "It updates the structure of an existing table",
                "It retrieves data from a table"
            ],
            "answer": "It deletes a table from the database"
        },
        {
            "question": "What does ALTER TABLE statement do in SQL?",
            "options": [
                "It creates a new table in the database",
                "It deletes a table from the database",
                "It updates the structure of an existing table",
                "It retrieves data from a table"
            ],
            "answer": "It updates the structure of an existing table"
        },
        {
            "question": "What does DROP TABLE statement do in SQL?",
            "options": [
                "It creates a new table in the database",
                "It deletes a table from the database",
                "It updates the structure of an existing table",
                "It retrieves data from a table"
            ],
            "answer": "It deletes a table from the database"
        },
        {
            "question": "What does CREATE INDEX statement do in SQL?",
            "options": [
                "It creates a new index on a table",
                "It deletes an index from a table",
                "It updates the structure of an existing index",
                "It retrieves data from a table"
            ],
            "answer": "It creates a new index on a table"
        },
        {
            "question": "What does DROP INDEX statement do in SQL?",
            "options": [
                "It creates a new index on a table",
                "It deletes an index from a table",
                "It updates the structure of an existing index",
                "It retrieves data from a table"
            ],
            "answer": "It deletes an index from a table"
        },
        {
            "question": "When should you use * in a SELECT statement?",
            "options": [
                "When you want to select all columns from a table",
                "When you want to select specific columns from a table",
                "When you want to select data from multiple tables",
                "When you want to select data based on a condition"
            ],
            "answer": "When you want to select all columns from a table"
        },
        {
            "question": "What doews SELECT DISTINCT statement do in SQL?",
            "options": [
                "It retrieves all data from a database",
                "It retrieves only unique values from a specified column",
                "It retrieves data based on a condition",
                "It retrieves data from multiple tables"
            ],
            "answer": "It retrieves only unique values from a specified column"
        },
        {
            "question": "What does WHERE clause do in SQL?",
            "options": [
                "It retrieves all data from a database",
                "It retrieves data based on a specified condition",
                "It retrieves data from multiple tables",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It retrieves data based on a specified condition"
        },
        {
            "question": "What is required around text values in SQL queries?",
            "options": [
                "Nothing, text values can be used as is",
                "Single quotes (' ')",
                "Double quotes (\" \")",
                "Backticks (` `)"
            ],
            "answer": "Single quotes (' ')"
        },
        {
            "question": "What does ORDER BY clause do in SQL?",
            "options": [
                "It retrieves all data from a database",
                "It retrieves data based on a specified condition",
                "It sorts the result set in ascending or descending order",
                "It retrieves data from multiple tables"
            ],
            "answer": "It sorts the result set in ascending or descending order"
        },
        {
            "question": "What does AND operator do in SQL?",
            "options": [
                "It retrieves data based on one of multiple conditions",
                "It retrieves data based on all specified conditions",
                "It retrieves data from multiple tables",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It retrieves data based on all specified conditions"
        },
        {
            "question": "What does OR operator do in SQL?",
            "options": [
                "It retrieves data based on one of multiple conditions",
                "It retrieves data based on all specified conditions",
                "It retrieves data from multiple tables",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It retrieves data based on one of multiple conditions"
        },
        {
            "question": "What does NOT operator do in SQL?",
            "options": [
                "It retrieves data based on one of multiple conditions",
                "It retrieves data based on all specified conditions",
                "It retrieves data that does not meet a specified condition",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It retrieves data that does not meet a specified condition"
        },
        {
            "question": "What does NOT LIKE operator do in SQL?",
            "options": [
                "It retrieves data based on one of multiple conditions",
                "It retrieves data based on all specified conditions",
                "It retrieves data that does not match a specified pattern",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It retrieves data that does not match a specified pattern"
        },
        {
            "question": "What does NOT BETWEEN operator do in SQL?",
            "options": [
                "It retrieves data based on one of multiple conditions",
                "It retrieves data based on all specified conditions",
                "It retrieves data that does not fall within a specified range",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It retrieves data that does not fall within a specified range"
        },
        {
            "question": "What does NOT IN operator do in SQL?",
            "options": [
                "It retrieves data based on one of multiple conditions",
                "It retrieves data based on all specified conditions",
                "It retrieves data that does not match any value in a specified list",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It retrieves data that does not match any value in a specified list"
        },
        {
            "question": "What does NOT IS NULL operator do in SQL?",
            "options": [
                "It retrieves data based on one of multiple conditions",
                "It retrieves data based on all specified conditions",
                "It retrieves data that is not null",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It retrieves data that is not null"
        },
        {
            "question": "What does INSERT INTO statement do in SQL?",
            "options": [
                "It retrieves data from a database",
                "It inserts new data into a database",
                "It updates existing data in a database",
                "It deletes data from a database"
            ],
            "answer": "It inserts new data into a database"
        },
        {
            "question": "What is NULL in SQL?",
            "options": [
                "A value that represents an unknown or missing value",
                "A value that represents zero",
                "A value that represents an empty string",
                "A value that represents a boolean false"
            ],
            "answer": "A value that represents an unknown or missing value"
        },
        {
            "question": "How to Test for NULL Values in SQL?",
            "options": [
                "Using IS NULL operator",
                "Using = NULL",
                "Using != NULL",
                "Using IS NOT NULL operator"
            ],
            "answer": "Using IS NULL operator"
        },
        {
            "question": "How to Test for NOT NULL Values in SQL?",
            "options": [
                "Using IS NULL operator",
                "Using = NULL",
                "Using != NULL",
                "Using IS NOT NULL operator"
            ],
            "answer": "Using IS NOT NULL operator"
        },
        {
            "question": "What happens if you omit the WHERE clause in an UPDATE statement?",
            "options": [
                "Only the first row will be updated",
                "Only the last row will be updated",
                "All rows in the table will be updated",
                "No rows will be updated"
            ],
            "answer": "All rows in the table will be updated"
        },
        {
            "question": "What happens if you omit the WHERE clause in a DELETE statement?",
            "options": [
                "Only the first row will be deleted",
                "Only the last row will be deleted",
                "All rows in the table will be deleted",
                "No rows will be deleted"
            ],
            "answer": "All rows in the table will be deleted"
        },
        {
            "question": "What does DELETE statement do in SQL?",
            "options": [
                "It retrieves data from a database",
                "It inserts new data into a database",
                "It updates existing data in a database",
                "It deletes data from a database"
            ],
            "answer": "It deletes data from a database"
        },
        {
            "question": "Hoe to delete all records from a table without deleting the table itself in SQL?",
            "options": [
                "Using DELETE statement without WHERE clause",
                "Using DROP TABLE statement",
                "Using TRUNCATE TABLE statement",
                "Using UPDATE statement to set all values to NULL"
            ],
            "answer": "Using TRUNCATE TABLE statement"
        },
        {
            "question": "What does TRUNCATE TABLE statement do in SQL?",
            "options": [
                "It deletes a table from the database",
                "It deletes all records from a table without deleting the table itself",
                "It updates the structure of an existing table",
                "It retrieves data from a table"
            ],
            "answer": "It deletes all records from a table without deleting the table itself"
        },
        {
            "question": "What does DROP TABLE statement do in SQL?",
            "options": [
                "It deletes a table from the database",
                "It deletes all records from a table without deleting the table itself",
                "It updates the structure of an existing table",
                "It retrieves data from a table"
            ],
            "answer": "It deletes a table from the database"
        },
        {
            "question": "What does LIMIT clause do in SQL?",
            "options": [
                "It limits the number of columns returned in a query",
                "It limits the number of rows returned in a query",
                "It limits the number of tables used in a query",
                "It limits the number of conditions in a query"
            ],
            "answer": "It limits the number of rows returned in a query"
        },
        {
            "question": "What does OFFSET clause do in SQL?",
            "options": [
                "It specifies the number of columns to skip before starting to return rows",
                "It specifies the number of rows to skip before starting to return rows",
                "It specifies the number of tables to skip before starting to return rows",
                "It specifies the number of conditions to skip before starting to return rows"
            ],
            "answer": "It specifies the number of rows to skip before starting to return rows"
        },
        {
            "question": "What does LIMIT with a WHERE clause do in SQL?",
            "options": [
                "It limits the number of columns returned based on a condition",
                "It limits the number of rows returned based on a condition",
                "It limits the number of tables used based on a condition",
                "It limits the number of conditions based on a condition"
            ],
            "answer": "It limits the number of rows returned based on a condition"
        },
        {
            "question": "What does LIMIT with an ORDER BY clause do in SQL?",
            "options": [
                "It limits the number of columns returned based on a specified order",
                "It limits the number of rows returned based on a specified order",
                "It limits the number of tables used based on a specified order",
                "It limits the number of conditions based on a specified order"
            ],
            "answer": "It limits the number of rows returned based on a specified order"
        },
        {
            "question": "What does GROUP BY clause do in SQL?",
            "options": [
                "It groups the result set based on a specified column",
                "It limits the number of rows returned in a query",
                "It sorts the result set in ascending or descending order",
                "It retrieves data from multiple tables"
            ],
            "answer": "It groups the result set based on a specified column"
        },
        {
            "question": "What does MIN() function do in SQL?",
            "options": [
                "It returns the minimum value from a specified column",
                "It returns the maximum value from a specified column",
                "It returns the average value from a specified column",
                "It returns the sum of values from a specified column"
            ],
            "answer": "It returns the minimum value from a specified column"
        },
        {
            "question": "What does MAX() function do in SQL?",
            "options": [
                "It returns the minimum value from a specified column",
                "It returns the maximum value from a specified column",
                "It returns the average value from a specified column",
                "It returns the sum of values from a specified column"
            ],
            "answer": "It returns the maximum value from a specified column"
        },
        {
            "question": "What does AVG() function do in SQL?",
            "options": [
                "It returns the minimum value from a specified column",
                "It returns the maximum value from a specified column",
                "It returns the average value from a specified column",
                "It returns the sum of values from a specified column"
            ],
            "answer": "It returns the average value from a specified column"
        },
        {
            "question": "What does SUM() function do in SQL?",
            "options": [
                "It returns the minimum value from a specified column",
                "It returns the maximum value from a specified column",
                "It returns the average value from a specified column",
                "It returns the sum of values from a specified column"
            ],
            "answer": "It returns the sum of values from a specified column"
        },
        {
            "question": "What does COUNT() function do in SQL?",
            "options": [
                "It returns the minimum value from a specified column",
                "It returns the maximum value from a specified column",
                "It returns the average value from a specified column",
                "It returns the number of rows that match a specified condition"
            ],
            "answer": "It returns the number of rows that match a specified condition"
        },
        {
            "question": "What does AS keyword do in SQL?",
            "options": [
                "It specifies an alias for a column or table",
                "It specifies a condition in a query",
                "It specifies a join between tables",
                "It specifies a group by clause"
            ],
            "answer": "It specifies an alias for a column or table"
        },
        {
            "question": "What does COUNT(*) do in SQL?",
            "options": [
                "It returns the number of columns in a table",
                "It returns the number of rows in a table",
                "It returns the number of unique values in a column",
                "It returns the number of rows that match a specified condition"
            ],
            "answer": "It returns the number of rows in a table"
        },
        {
            "question": "What does COUNT(DISTINCT column_name) do in SQL?",
            "options": [
                "It returns the number of columns in a table",
                "It returns the number of rows in a table",
                "It returns the number of unique values in a specified column",
                "It returns the number of rows that match a specified condition"
            ],
            "answer": "It returns the number of unique values in a specified column"
        },
        {
            "question": "What does COUNT(columnname) do in SQL?",
            "options": [
                "It returns the number of columns in a table",
                "It returns the number of rows in a table",
                "It returns the number of non-null values in a specified column",
                "It returns the number of rows that match a specified condition"
            ],
            "answer": "It returns the number of non-null values in a specified column"
        },
        {
            "question": "What does LIKE operator do in SQL?",
            "options": [
                "It retrieves data based on one of multiple conditions",
                "It retrieves data based on all specified conditions",
                "It retrieves data that matches a specified pattern",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It retrieves data that matches a specified pattern"
        },
        {
            "question": "What does IN operator do in SQL?",
            "options": [
                "It retrieves data based on one of multiple conditions",
                "It retrieves data based on all specified conditions",
                "It retrieves data that matches any value in a specified list",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It retrieves data that matches any value in a specified list"
        },
        {
            "question": "What does BETWEEN operator do in SQL?",
            "options": [
                "It retrieves data based on one of multiple conditions",
                "It retrieves data based on all specified conditions",
                "It retrieves data that falls within a specified range",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It retrieves data that falls within a specified range"
        },
        {
            "question": "What should be the date format when inserting date values into a MySQL database?",
            "options": [
                "MM/DD/YYYY",
                "DD/MM/YYYY",
                "YYYY-MM-DD",
                "MM-DD-YYYY"
            ],
            "answer": "YYYY-MM-DD"
        },
        {
            "question": "What does NOW() function do in SQL?",
            "options": [
                "It returns the current date and time",
                "It returns the current date",
                "It returns the current time",
                "It returns the current year"
            ],
            "answer": "It returns the current date and time"
        },
        {
            "question": "What does CURDATE() function do in SQL?",
            "options": [
                "It returns the current date and time",
                "It returns the current date",
                "It returns the current time",
                "It returns the current year"
            ],
            "answer": "It returns the current date"
        },
        {
            "question": "What does CURTIME() function do in SQL?",
            "options": [
                "It returns the current date and time",
                "It returns the current date",
                "It returns the current time",
                "It returns the current year"
            ],
            "answer": "It returns the current time"
        },
        {
            "question": "What does YEAR() function do in SQL?",
            "options": [
                "It returns the current date and time",
                "It returns the current date",
                "It returns the current time",
                "It returns the current year"
            ],
            "answer": "It returns the current year"
        },
        {
            "question": "What does DATE() function do in SQL?",
            "options": [
                "It extracts the date part from a date or datetime expression",
                "It extracts the time part from a date or datetime expression",
                "It extracts the year part from a date or datetime expression",
                "It extracts the month part from a date or datetime expression"
            ],
            "answer": "It extracts the date part from a date or datetime expression"
        },
        {
            "question": "What does TIME() function do in SQL?",
            "options": [
                "It extracts the date part from a date or datetime expression",
                "It extracts the time part from a date or datetime expression",
                "It extracts the year part from a date or datetime expression",
                "It extracts the month part from a date or datetime expression"
            ],
            "answer": "It extracts the time part from a date or datetime expression"
        },
        {
            "question": "What does MONTH() function do in SQL?",
            "options": [
                "It extracts the date part from a date or datetime expression",
                "It extracts the time part from a date or datetime expression",
                "It extracts the year part from a date or datetime expression",
                "It extracts the month part from a date or datetime expression"
            ],
            "answer": "It extracts the month part from a date or datetime expression"
        },
        {
            "question": "What does YEAR() function do in SQL?",
            "options": [
                "It extracts the date part from a date or datetime expression",
                "It extracts the time part from a date or datetime expression",
                "It extracts the year part from a date or datetime expression",
                "It extracts the month part from a date or datetime expression"
            ],
            "answer": "It extracts the year part from a date or datetime expression"
        },
        {
            "question": "What does DATEDIFF() function do in SQL?",
            "options": [
                "It returns the number of days between two date values",
                "It returns the number of months between two date values",
                "It returns the number of years between two date values",
                "It returns the number of hours between two date values"
            ],
            "answer": "It returns the number of days between two date values"
        },
        {
            "question": "What does DATE_ADD() function do in SQL?",
            "options": [
                "It adds a specified time interval to a date value",
                "It subtracts a specified time interval from a date value",
                "It returns the current date and time",
                "It returns the current date"
            ],
            "answer": "It adds a specified time interval to a date value"
        },
        {
            "question": "What does DATE_SUB() function do in SQL?",
            "options": [
                "It adds a specified time interval to a date value",
                "It subtracts a specified time interval from a date value",
                "It returns the current date and time",
                "It returns the current date"
            ],
            "answer": "It subtracts a specified time interval from a date value"
        },
        {
            "question": "What does JOIN clause do in SQL?",
            "options": [
                "It retrieves data from a single table",
                "It retrieves data from multiple tables based on a related column",
                "It retrieves data based on a specified condition",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It retrieves data from multiple tables based on a related column"
        },
        {
            "question": "What does INNER JOIN do in SQL?",
            "options": [
                "It retrieves all records from both tables",
                "It retrieves only the records that have matching values in both tables",
                "It retrieves all records from the left table and the matching records from the right table",
                "It retrieves all records from the right table and the matching records from the left table"
            ],
            "answer": "It retrieves only the records that have matching values in both tables"
        },
        {
            "question": "What does LEFT JOIN do in SQL?",
            "options": [
                "It retrieves all records from both tables",
                "It retrieves only the records that have matching values in both tables",
                "It retrieves all records from the left table and the matching records from the right table",
                "It retrieves all records from the right table and the matching records from the left table"
            ],
            "answer": "It retrieves all records from the left table and the matching records from the right table"
        },
        {
            "question": "What does RIGHT JOIN do in SQL?",
            "options": [
                "It retrieves all records from both tables",
                "It retrieves only the records that have matching values in both tables",
                "It retrieves all records from the left table and the matching records from the right table",
                "It retrieves all records from the right table and the matching records from the left table"
            ],
            "answer": "It retrieves all records from the right table and the matching records from the left table"
        },
        {
            "question": "What does FULL OUTER JOIN do in SQL?",
            "options": [
                "It retrieves all records from both tables",
                "It retrieves only the records that have matching values in both tables",
                "It retrieves all records from the left table and the matching records from the right table",
                "It retrieves all records from the right table and the matching records from the left table"
            ],
            "answer": "It retrieves all records from both tables"
        },
        {
            "question": "What does CROSS JOIN do in SQL?",
            "options": [
                "It retrieves all records from both tables",
                "It retrieves only the records that have matching values in both tables",
                "It retrieves all possible combinations of records from both tables",
                "It retrieves only unique combinations of records from both tables"
            ],
            "answer": "It retrieves all possible combinations of records from both tables"
        },
        {
            "question": "What does SELF JOIN do in SQL?",
            "options": [
                "It retrieves data from a single table",
                "It retrieves data from multiple tables based on a related column",
                "It retrieves data based on a specified condition",
                "It retrieves data from the same table by joining it with itself"
            ],
            "answer": "It retrieves data from the same table by joining it with itself"
        },
        {
            "question": "What does NATURAL JOIN do in SQL?",
            "options": [
                "It retrieves all records from both tables",
                "It retrieves only the records that have matching values in both tables",
                "It automatically joins tables based on columns with the same name and compatible data types",
                "It retrieves all possible combinations of records from both tables"
            ],
            "answer": "It automatically joins tables based on columns with the same name and compatible data types"
        },
        {
            "question": "What does USING clause do in SQL JOINs?",
            "options": [
                "It specifies the columns to be used for joining tables",
                "It specifies the condition for joining tables",
                "It specifies the type of join to be performed",
                "It specifies the order of joining tables"
            ],
            "answer": "It specifies the columns to be used for joining tables"
        },
        {
            "question": "What does ON clause do in SQL JOINs?",
            "options": [
                "It specifies the columns to be used for joining tables",
                "It specifies the condition for joining tables",
                "It specifies the type of join to be performed",
                "It specifies the order of joining tables"
            ],
            "answer": "It specifies the condition for joining tables"
        },
        {
            "question": "What does UNION operator do in SQL?",
            "options": [
                "It combines the result sets of two or more SELECT statements",
                "It retrieves data from a single table",
                "It retrieves data based on a specified condition",
                "It retrieves only unique values from a specified column"
            ],
            "answer": "It combines the result sets of two or more SELECT statements"
        },
        {
            "question": "What does UNION ALL operator do in SQL?",
            "options": [
                "It combines the result sets of two or more SELECT statements and removes duplicates",
                "It combines the result sets of two or more SELECT statements and includes duplicates",
                "It retrieves data from a single table",
                "It retrieves data based on a specified condition"
            ],
            "answer": "It combines the result sets of two or more SELECT statements and includes duplicates"
        },
        {
            "question": "What does INTERSECT operator do in SQL?",
            "options": [
                "It returns the common records from two SELECT statements",
                "It returns all records from both SELECT statements",
                "It returns the unique records from both SELECT statements",
                "It returns the records that are not common between two SELECT statements"
            ],
            "answer": "It returns the common records from two SELECT statements"
        },
        {
            "question": "What does EXCEPT operator do in SQL?",
            "options": [
                "It returns the common records from two SELECT statements",
                "It returns all records from both SELECT statements",
                "It returns the unique records from both SELECT statements",
                "It returns the records that are not common between two SELECT statements"
            ],
            "answer": "It returns the records that are not common between two SELECT statements"
        },
        {
            "question": "What does EXISTS operator do in SQL?",
            "options": [
                "It checks if a subquery returns any records",
                "It checks if a subquery returns all records",
                "It checks if a subquery returns unique records",
                "It checks if a subquery returns no records"
            ],
            "answer": "It checks if a subquery returns any records"
        },
        {
            "question": "What does NOT EXISTS operator do in SQL?",
            "options": [
                "It checks if a subquery returns any records",
                "It checks if a subquery returns all records",
                "It checks if a subquery returns unique records",
                "It checks if a subquery returns no records"
            ],
            "answer": "It checks if a subquery returns no records"
        },
        {
            "question": "What does SUBQUERY do in SQL?",
            "options": [
                "It is a query nested inside another query",
                "It is a query that retrieves data from multiple tables",
                "It is a query that retrieves data based on a specified condition",
                "It is a query that retrieves only unique values from a specified column"
            ],
            "answer": "It is a query nested inside another query"
        },
        {
            "question": "What does CORRELATED SUBQUERY do in SQL?",
            "options": [
                "It is a subquery that can be executed independently",
                "It is a subquery that references columns from the outer query",
                "It is a subquery that retrieves data from multiple tables",
                "It is a subquery that retrieves data based on a specified condition"
            ],
            "answer": "It is a subquery that references columns from the outer query"
        },
        {
            "question": "What does EXISTS operator do in a correlated subquery in SQL?",
            "options": [
                "It checks if the correlated subquery returns any records",
                "It checks if the correlated subquery returns all records",
                "It checks if the correlated subquery returns unique records",
                "It checks if the correlated subquery returns no records"
            ],
            "answer": "It checks if the correlated subquery returns any records"
        },
        {
            "question": "What does NOT EXISTS operator do in a correlated subquery in SQL?",
            "options": [
                "It checks if the correlated subquery returns any records",
                "It checks if the correlated subquery returns all records",
                "It checks if the correlated subquery returns unique records",
                "It checks if the correlated subquery returns no records"
            ],
            "answer": "It checks if the correlated subquery returns no records"
        },
        {
            "question": "What does ANY operator do in SQL?",
            "options": [
                "It compares a value to any value in a list or subquery",
                "It compares a value to all values in a list or subquery",
                "It compares a value to unique values in a list or subquery",
                "It compares a value to no values in a list or subquery"
            ],
            "answer": "It compares a value to any value in a list or subquery"
        },
        {
            "question": "What does ALL operator do in SQL?",
            "options": [
                "It compares a value to any value in a list or subquery",
                "It compares a value to all values in a list or subquery",
                "It compares a value to unique values in a list or subquery",
                "It compares a value to no values in a list or subquery"
            ],
            "answer": "It compares a value to all values in a list or subquery"
        },
        {
            "question": "What does UNIQUE operator do in SQL?",
            "options": [
                "It compares a value to any value in a list or subquery",
                "It compares a value to all values in a list or subquery",
                "It compares a value to unique values in a list or subquery",
                "It compares a value to no values in a list or subquery"
            ],
            "answer": "It compares a value to unique values in a list or subquery"
        },
        {
            "question": "What does NONE operator do in SQL?",
            "options": [
                "It compares a value to any value in a list or subquery",
                "It compares a value to all values in a list or subquery",
                "It compares a value to unique values in a list or subquery",
                "It compares a value to no values in a list or subquery"
            ],
            "answer": "It compares a value to no values in a list or subquery"
        },
        {
            "question": "What does CASE statement do in SQL?",
            "options": [
                "It performs conditional logic in a query",
                "It retrieves data from a database",
                "It updates data in a database",
                "It deletes data from a database"
            ],
            "answer": "It performs conditional logic in a query"
        },
        {
            "question": "What does IF statement do in SQL?",
            "options": [
                "It performs conditional logic in a query",
                "It retrieves data from a database",
                "It updates data in a database",
                "It deletes data from a database"
            ],
            "answer": "It performs conditional logic in a query"
        },
        {
            "question": "What does HAVING clause do in SQL?",
            "options": [
                "It filters the result set based on a specified condition",
                "It groups the result set based on a specified column",
                "It sorts the result set in ascending or descending order",
                "It retrieves data from multiple tables"
            ],
            "answer": "It filters the result set based on a specified condition"
        },
        {
            "question": "What does INSERT INTO SELECT statement do in SQL?",
            "options": [
                "It retrieves data from a database",
                "It inserts new data into a database based on the result of a SELECT statement",
                "It updates existing data in a database",
                "It deletes data from a database"
            ],
            "answer": "It inserts new data into a database based on the result of a SELECT statement"
        }
    ]
}
