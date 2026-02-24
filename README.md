## Overview
Small Angular (v21.1.x) app demonstrating:
- REST API consumption via HttpClient
- Routing with route parameters
- Loading + error handling
- Client-side search/filtering
- Basic unit tests (Vitest) -> would prefer jest tests 

## API
Uses JSONPlaceholder:
- List: GET https://jsonplaceholder.typicode.com/users
- Detail: GET https://jsonplaceholder.typicode.com/users/:id

## Accessing
``` bash
npm start
```
Open http://localhost:4200/

## Testing
``` bash
npm test
```

## Project specs:
- Description of the API or mock data source
  - I am using https://jsonplaceholder.typicode.com/ to have an endpoint with fake data. Here is the usage guide: https://jsonplaceholder.typicode.com/guide/
  - This project is using Angular 21.1.0

- Architecture decisions, Trade off, What I would implement if I had more time
  - Inside the `user.service` i am choosing to cache the data via `shareReplay(1)` this avoids having to refetch the data. I would eventually build out a refresh/invalidation mechanism here to ensure that the data stays valid
  - Searching is enabled on the client side currently, retrevial of data and then displaying. For larger sets, i would implement a pagination or some level of filtering
  - Timeboxing: I focused on core requirements (list + detail + routing + API + loading/error + client-side search). Tests are intentionally limited to a few high-value checks (service endpoints + basic component rendering). With more time I would add pagination and more component/router integration tests. Used AI assistance for scaffolding and quick reference; final structure and decisions are mine.