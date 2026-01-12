### How to run

* npm start to start hosting it on localhost:3000, check terminal in order to get the correct URL

* depending on the method u want to use u can use this command on ur command prompt

### Create using POST


    curl -X POST http://localhost:3000/unitsTable -H "Content-Type: application/json" -d "{\"id\":4,\"name\":\"Klantenproduct 4\"}"

### Read using GET

    curl http://localhost:3000/unitsTable

### Write using PUT 

    curl -X PUT http://localhost:3000/unitsTable/4 -H "Content-Type: application/json" -d '{"name":"Updated Unit 4"}'

### Delete using DELETE

    curl -X DELETE http://localhost:3000/unitsTable/4


This has no security meaning anyone with access to the URL can change the Table as much as they want to!
