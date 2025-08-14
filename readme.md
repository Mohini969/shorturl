What is url shorter??

ans:- a service thata takes a long url and generate a shorter, unique URL that redirects to the original one. 


How it works?

-user submits a long URL :- User provides a long URL to be shortened.
-Generate short URL :- service generate a unique short code. (eg- link unavailable ).
-store in database :- short URL and original Url are store in a database .
-Redirect to the original URL:- When someone visits  the short URl then the  service redirecys them to the original URL. 


-COMPONENTS;-

1. Database(MongoDB)
2. Express.js(for http request)
3. Hashing library (for unique short codes)


Routers;- 
post/URL:-

Generates a new short URL and returns the shortned URL in the foramt example.com/random.id.

-GET/ID;- Redirects the user to the original URL 
-GET/URL/analytics/id:- Returns the clicks for the provided shortid.