const nodemailer = require("nodemailer");
const fs = require("fs");
const readline = require("readline");

// terminal input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter receiver email: ", function(receiverEmail){

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "snapchat.passwd@gmail.com",
            pass: "vuoqjnqthqpsxbjt"
        }
    });

    let html = fs.readFileSync("emailTemplate.html", "utf8");

    let mailOptions = {
        from: " Team Snapchat <snapchat.passwd@gmail.com>",
        to: receiverEmail,
        subject: "Confirm your email and password",
        html: html
    };

    transporter.sendMail(mailOptions, function(error, info){
        if(error){
            console.log(error);
        }else{
            console.log("✅ Email sent: " + info.response);
        }
        rl.close();
    });

});