const express = require('express');

const{loggerMiddleware} = require('./middlewares/logger')
const bookRouter = require('./routes/book.route')

const app = express();
const port = 8000;

// In-memory DB



function customMiddleware(req,res,next){
  console.log('I am custom middle ware')

}

// Middleware
app.use(express.json());

// Logging middleware
app.use(loggerMiddleware );

// this will run in every case either get post patch delete becuase hmne path de diya hai jb ye path ki query aaeygi thi middleware will run


// Routes
app.use('/books' , bookRouter)

// Start server
app.listen(port, () => {
  console.log(`📚 HTTP server running on port ${port}`);
});
