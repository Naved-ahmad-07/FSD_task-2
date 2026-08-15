Project Overview - 

A Node.js web application built using standard modules (http, fs, url) to process dynamic form data using GET request query strings.

Routing: Serves a form on / and processes submitted data on /submit.

Query Parsing: Extracts name and mobile parameters directly from the request URL using Node's url module.

Validation & Storage: Validates input fields and appends formatted student details into data.txt.

User Feedback: Renders success HTML responses with navigation back to the main form.