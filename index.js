// const express= require("express");
// const connectToMongoDB = require("./connect");
// const urlRoute = require("./routes/url");
// const  URL= require("./models/url");
// const shortId = require("shortid");
// // const { connect } = require("http2");

// const app=express();
// const PORT=8001;
// connectToMongoDB("mongodb://localhost:27017/short-iddd")
// .then(() => console.log("MONGODB connected"))
// .catch((err) => console.error("MongoDB connection error:", err));

// app.use(express.json());


// app.use("/url",urlRoute);
// app.get("/test", async (req,res) =>{

//     const allUrls =await(URL.find({}));d
//     return res.end
//        <html>
//     <head></head>
//     <body>
//     <ol>
//     ${allUrls.map(url=>`<li>${shortId}-${url.redirectURL}-${url.visiteHistorty.length} </li>)}
//     </ol>
//     </body>
//     },{

//         $push:{
//             visiteHistorty:{
//                 timestamp:Date.now(),
//             }
//         },
//     });

//     res.redirect(entry.redirectURL);
    
// })
// app.listen(PORT,()=>console.log(`server started at PORT: ${PORT}`));



const express = require("express");
const connectToMongoDB = require("./connect");

const urlRoute = require("./routes/url");
const staticRouter=require("./routes/staticRouter");
const URL = require("./models/url");
const shortId = require("shortid");

const app = express();
const PORT = 8001;

connectToMongoDB("mongodb://localhost:27017/short-iddd")
  .then(() => console.log("MONGODB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use(express.json());

app.use("/url", urlRoute);

app.get("/url/:shortId", async (req, res) => {
  const allUrls = await URL.find({});
  return res.end(`
    <html>
    <head></head>
    <body>
    <ol>
    ${allUrls
      .map(
        (url) =>
          `<li>${shortId.generate()} - ${url.redirectURL} - ${url.visiteHistorty.length}</li>`
      )
      .join("")}
    </ol>
    </body>
    </html>
  `);
});

app.listen(PORT, () => console.log(`server started at PORT: ${PORT}`));
