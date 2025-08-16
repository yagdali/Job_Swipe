const express = require('express')
const router = express.Router()


router.get('/contactUs', (req, res) => {

    const userData = 
    [
      {
        "id": 1,
        "name": "Pete Pirate",
        "email": "pp@ecu.edu",
        "website": "ECU.edu"
      },
      {
        "id": 2,
        "name": "Bill Gates",
        "email": "BG@hotmail.com",
        "website": "Linkedin.com"
      }, 
      {
        "id": 3,
        "name": "92 Rock",
        "email": "92rock@radio.com",
        "website": "Local Radio"
      },
      {
        "id": 4,
        "name": "n/a",
        "email": "n/a",
        "website": "other"
      }
    ]
    
    res.send(userData)

})

module.exports = router