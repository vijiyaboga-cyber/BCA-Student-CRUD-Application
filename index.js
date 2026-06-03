import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// In-Memory Database Array
let students = [
  { id: 1, name: "Rahul Kumar", course: "BCA Final Year" },
  { id: 2, name: "Anjali Sharma", course: "BCA 1st Sem" }
];

// 1. READ Operation
app.get('/', (req, res) => {
  let tableRows = students.map(student => `
    <tr>
      <td>${student.name}</td>
      <td>${student.course}</td>
      <td><a href="/delete/${student.id}" class="delete-btn">Delete</a></td>
    </tr>
  `).join('');

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Student Records Manager</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; background-color: #f4f7f6; }
            .container { max-width: 600px; margin: auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
            h2 { text-align: center; color: #333; }
            form { display: flex; gap: 10px; margin-bottom: 20px; }
            input { flex: 1; padding: 10px; border: 1px solid #ccc; border-radius: 4px; }
            button { padding: 10px 15px; background-color: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; }
            button:hover { background-color: #218838; }
            table { width: 100%; border-collapse: collapse; }
            th, td { padding: 12px; border-bottom: 1px solid #ddd; text-align: left; }
            th { background-color: #f8f9fa; }
            .delete-btn { color: #dc3545; text-decoration: none; font-weight: bold; }
            .delete-btn:hover { text-decoration: underline; }
        </style>
    </head>
    <body>
    <div class="container">
        <h2>Student Records Manager</h2>
        
        <form action="/add" method="POST">
            <input type="text" name="name" placeholder="Student Name" required>
            <input type="text" name="course" placeholder="Course (e.g., BCA)" required>
            <button type="submit">Add Student</button>
        </form>

        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Course</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${tableRows}
            </tbody>
        </table>
    </div>
    </body>
    </html>
  `);
});

// 2. CREATE Operation
app.post('/add', (req, res) => {
  const { name, course } = req.body;
  if (name && course) {
    students.push({
      id: Date.now(),
      name: name,
      course: course
    });
  }
  res.redirect('/');
});

// 3. DELETE Operation
app.get('/delete/:id', (req, res) => {
  const idToFilter = parseInt(req.params.id);
  students = students.filter(student => student.id !== idToFilter);
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(\`Server running on http://localhost:\${PORT}\`);
});