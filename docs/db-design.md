# db design

* User:

- userName : String
- email :[string , unique , required]
- password : [string , required in case local provider ]
- provider :[string , enum [ 'google', 'facebook' ,'local'] ]
- isVerified :[Boolean , default : false]
- isDeleted : [Boolean , default : false]
- createdAt
- updatedAt

================================================================

*massage :

- content : String
- sender : [string , optional :ref "User"]
- receiver :[string , required :ref "User"]
- isDeleted : [Boolean , default : false]
- createdAt
- updatedAt
- attachmentPath : [ String, optional]


=========================================================

*otp : 

- code : [String , length-6]
- userId : objectId ,ref:"User"
- expiryAt : Date 
  
  