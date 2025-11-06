var firebaseConfig = {
  apiKey: "AIzaSyAlnyoMhyJLdTlI_amm3ViqfBxrMy8rBOg",
  authDomain: "pakwancentersoftware.firebaseapp.com",
  databaseURL: "https://pakwancentersoftware-default-rtdb.firebaseio.com",
  projectId: "pakwancentersoftware",
  storageBucket: "pakwancentersoftware.firebasestorage.app",
  messagingSenderId: "192330446411",
  appId: "1:192330446411:web:de577faa4b5455f6487fce"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);
var db = firebase.database();

console.log(db);

function saveData(name,address,cnic,mobile,email,remarks) {
    var iname = document.getElementById("name").value;
    var iaddress = document.getElementById("address").value;
    var icnic = document.getElementById("cnic").value;
    var imobile = document.getElementById("mobile").value;
    var iemail = document.getElementById("email").value;
    var iremarks = document.getElementById("remarks").value;

    var obj = {
        name: iname,
        address: iaddress,
        cnic: icnic,
        mobile: imobile,
        email: iemail,
        remarks: iremarks,
    };
    console.log(obj);
    firebase.database().ref("member").push(obj);
    alert("Successfully Saved")
    GetDataFromDatabase()
    // window.location.href="./contactinfo.html"
}

function GetDataFromDatabase(){
       firebase.database().ref("members").on("child_added", function(data){
        console.log(data.val())
       })
}