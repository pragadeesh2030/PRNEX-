import { CodeSnippet } from "../types";

export const VIVA_SNIPPETS: CodeSnippet[] = [
  {
    id: "python-auth",
    projectId: "112",
    title: "Project Jarvis Smart Orchestrator (auth.py)",
    language: "python",
    description: "Inspect the core security gateway of Project Jarvis (ID: 112) that decodes symmetric security tokens to authorize commands.",
    lines: [
      {
        lineNumber: 1,
        code: "from fastapi import FastAPI, Depends, HTTPException, status",
        concept: "FastAPI Framework Bootstrapping",
        explanation: "Imports the core web library, dependency injectors, and pre-formatted HTTP error response generators.",
        vivaQuestion: "Why is FastAPI preferred for Jarvis over older alternatives like Flask?",
        vivaAnswer: "FastAPI is asynchronous (built on ASGI), which allows Jarvis to handle high-concurrency requests and voice-stream inputs asynchronously without blocking thread pools."
      },
      {
        lineNumber: 2,
        code: "from jose import jwt, JWTError",
        concept: "JSON Web Cryptography",
        explanation: "Imports jose primitives to decode, encode, and cryptographically verify signature blocks on incoming client commands.",
        vivaQuestion: "What components form a standard JSON Web Token (JWT)?",
        vivaAnswer: "A JWT is composed of three dot-separated Base64Url-encoded sections: the Header (identifies the hashing algorithm), the Payload (holds JSON claims, e.g., scope and user ID), and the Cryptographic Signature (verifies integrity)."
      },
      {
        lineNumber: 3,
        code: "SECRET_KEY = 'jarvis_secret_secure_hash_key_999'",
        concept: "Symmetric Encryption Secret",
        explanation: "The confidential key string used to decrypt and verify token signatures submitted by users to prove authenticity.",
        vivaQuestion: "Is hardcoding the SECRET_KEY directly inside source code secure? How would you solve this?",
        vivaAnswer: "Hardcoding secrets is insecure because it exposes sensitive keys in repository files. In a production pipeline, I would inject this as an environment variable (loaded via process.env or os.getenv) and manage it through secure vault storage."
      },
      {
        lineNumber: 4,
        code: "def verify_access_token(token: str):",
        concept: "Python Parameter Type Hinting",
        explanation: "Defines the signature verification helper, declaring that the parameter 'token' must strictly be a string primitive.",
        vivaQuestion: "What is the primary benefit of Python Type Hinting in FastAPI controllers?",
        vivaAnswer: "Type hinting enables FastAPI to run automatic static code validation, perform background schema checks via Pydantic, and dynamically build interactive Swagger OpenAPI docs."
      },
      {
        lineNumber: 5,
        code: "    try:",
        concept: "Error Capture Boundary",
        explanation: "Configures a try-except block to safely capture validation, signature expiry, or token manipulation faults.",
        vivaQuestion: "What happens if an external attacker edits the token data and submits it to Jarvis?",
        vivaAnswer: "The jwt.decode function will fail to reproduce the correct cryptographic hash, raising a JWTError exception immediately. The controller safely blocks the request."
      },
      {
        lineNumber: 6,
        code: "        payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])",
        concept: "Token Verification and Expiry Checks",
        explanation: "Symmetrically decodes the token with HMAC-SHA256 and asserts that the current timestamp is prior to the token's expiry.",
        vivaQuestion: "What does HS256 signify here?",
        vivaAnswer: "HS256 is a symmetric hashing algorithm (HMAC with SHA-256) where both the token issuer and verified server share a single private secret. RS255 is asymmetric (Private/Public key pair)."
      },
      {
        lineNumber: 7,
        code: "        user_id: str = payload.get('sub')",
        concept: "Payload Claim Extraction",
        explanation: "Retrieves the standard 'sub' (subject) claim which contains the unique identifier of the authorized controller.",
        vivaQuestion: "What other standard claims are commonly parsed in a JWT payload?",
        vivaAnswer: "Standard claims include 'exp' (expiration time), 'iat' (issued at timestamp), 'iss' (token issuer identity), and 'aud' (intended audience)."
      },
      {
        lineNumber: 8,
        code: "        return user_id",
        concept: "Security Context Resolution",
        explanation: "Returns the authenticated user's ID to allow routing modules to load user-specific parameters.",
        vivaQuestion: "Does decoding a token trigger a slower database transaction query?",
        vivaAnswer: "No. Since JWT is self-contained and cryptographically signed, the server verifies it in-memory mathematically. This avoids latency-heavy database lookups on every single command."
      },
      {
        lineNumber: 9,
        code: "    except JWTError:",
        concept: "Fault Interception Gate",
        explanation: "Catches token-related validation exceptions such as bad signatures, incorrect formats, or expiration.",
        vivaQuestion: "What status code should represent authentication failure?",
        vivaAnswer: "It should return HTTP 401 Unauthorized. This indicates the client's identity could not be verified and tells them to log in again."
      },
      {
        lineNumber: 10,
        code: "        raise HTTPException(status_code=401, detail='Token invalid')",
        concept: "FastAPI Exception Propagation",
        explanation: "Halts downstream controller logic immediately and sends a 401 response back to the client interface.",
        vivaQuestion: "What is the difference between a 401 and 403 status code?",
        vivaAnswer: "401 Unauthorized means the client has not proved their identity (anonymous/expired). 403 Forbidden means the client's identity is known, but they do not possess the required privilege level."
      }
    ]
  },
  {
    id: "react-fetch",
    projectId: "105",
    title: "Project E-Commerce Secure Dashboard (dashboard.tsx)",
    language: "typescript",
    description: "Review the client-side state synchronization logic of Project 105 that displays live, authenticated store metrics.",
    lines: [
      {
        lineNumber: 1,
        code: "import { useState, useEffect } from 'react';",
        concept: "Core React State & Sync Imports",
        explanation: "Loads state management (useState) and effect execution (useEffect) hooks from React.",
        vivaQuestion: "Can we fetch data directly in the body of a React functional component?",
        vivaAnswer: "No. Fetching inside the component body triggers a network request on every single render. Since rendering triggers state updates, this would create an infinite network loop."
      },
      {
        lineNumber: 2,
        code: "export function Dashboard() {",
        concept: "Component Declaration",
        explanation: "Declares a React functional component to render the premium telemetry dashboard.",
        vivaQuestion: "How do functional components differ from traditional React class components?",
        vivaAnswer: "Functional components are simpler, lighter, and leverage Hooks (like useState) to encapsulate state. Class components require complex lifecycles and 'this' binding."
      },
      {
        lineNumber: 3,
        code: "  const [data, setData] = useState<Project[]>([]);",
        concept: "TypeScript Generic Hooks",
        explanation: "Defines the 'data' state array, strictly typed to only accept arrays of 'Project' structures.",
        vivaQuestion: "What is the purpose of the <Project[]> parameter here?",
        vivaAnswer: "It is a TypeScript generic. It enforces compile-time safety, ensuring autocomplete references are correct and preventing assignments of incompatible objects to the state."
      },
      {
        lineNumber: 4,
        code: "  const [loading, setLoading] = useState(true);",
        concept: "Visual State Switch",
        explanation: "Initializes a boolean state variable 'loading' to true, showing placeholders or loaders.",
        vivaQuestion: "What UX issues occur if you don't track loading states?",
        vivaAnswer: "The UI would attempt to render undefined fields before the network response resolves, leading to empty list flickers or fatal javascript crashes."
      },
      {
        lineNumber: 5,
        code: "  useEffect(() => {",
        concept: "Synchronization Hook",
        explanation: "Declares an effect block that handles side-effects like fetching data when the view mounts.",
        vivaQuestion: "What is the array parameter passed at the end of the useEffect hook?",
        vivaAnswer: "It is the dependency array. It dictates when the hook re-executes. Passing an empty array [] restricts execution to exactly once when the component is mounted."
      },
      {
        lineNumber: 6,
        code: "    fetch('/api/projects')",
        concept: "Native Client REST Call",
        explanation: "Sends an HTTP GET command to the local server endpoint to fetch project logs.",
        vivaQuestion: "How does REST compare with a modern alternative like GraphQL?",
        vivaAnswer: "REST relies on standard HTTP verbs and deterministic URLs returning complete records. GraphQL enables the client to ask for specific nested structures using a query language."
      },
      {
        lineNumber: 7,
        code: "      .then(res => res.json())",
        concept: "Asynchronous Parser Promise",
        explanation: "Converts the raw HTTP response stream into a parsed JavaScript array.",
        vivaQuestion: "Why does converting a response to JSON require a Promise?",
        vivaAnswer: "Because HTTP headers arrive first, before the actual data content. Reading the rest of the stream body is an asynchronous operation, so res.json() returns a Promise."
      },
      {
        lineNumber: 8,
        code: "      .then(items => { setData(items); setLoading(false); })",
        concept: "Concurrent State Sync",
        explanation: "Populates the data state with the parsed array and disables the visual loading skeleton.",
        vivaQuestion: "Are state setter updates in React synchronous or asynchronous?",
        vivaAnswer: "They are asynchronous and batched by React to avoid unnecessary and expensive DOM repaints. Reading state immediately after setting it will yield old data."
      },
      {
        lineNumber: 9,
        code: "      .catch(err => console.error('Failed to resolve data:', err));",
        concept: "Client Resiliency & Logs",
        explanation: "Gracefully captures network errors, server crashes, or timeouts to prevent application crashes.",
        vivaQuestion: "How can we make this error handling production-grade?",
        vivaAnswer: "I would define an 'error' state variable and show a friendly reload screen with a manual retry button, instead of only logging the trace silently to the console."
      },
      {
        lineNumber: 10,
        code: "  }, []);",
        concept: "Hook Terminus",
        explanation: "Finalizes the effect callback binding with an empty dependency array.",
        vivaQuestion: "What is the purpose of returning a function inside useEffect?",
        vivaAnswer: "It serves as the cleanup function. It runs when the component is unmounting to avoid memory leaks, clear active timeouts, or disconnect WebSocket sockets."
      }
    ]
  },
  {
    id: "python-scraper",
    projectId: "204",
    title: "Project TeleScraper Automation Web Scraper (scraper.py)",
    language: "python",
    description: "Examine the dynamic BeautifulSoup and requests automation architecture in Project 204 that pushes live telegram notifications.",
    lines: [
      {
        lineNumber: 1,
        code: "import requests\nfrom bs4 import BeautifulSoup",
        concept: "Web Scraping Packages",
        explanation: "Imports requests to send raw HTTP requests and BeautifulSoup to parse the resulting HTML document trees.",
        vivaQuestion: "Why is BeautifulSoup preferred over regex for parsing HTML?",
        vivaAnswer: "Regex struggles with nested, unstructured, or malformed HTML tags. BeautifulSoup parses HTML into a nested tree structure, making it highly robust and readable to traverse elements."
      },
      {
        lineNumber: 2,
        code: "def scrape_real_estate():",
        concept: "Scraper Routine Definition",
        explanation: "Declares the main Python function responsible for downloading and extracting listing details.",
        vivaQuestion: "What are some ethical considerations and rules to respect when building scrapers?",
        vivaAnswer: "We must respect the website's 'robots.txt' instructions, avoid overloading target servers by using delay throttles (rate limiting), and respect copyrighted personal data."
      },
      {
        lineNumber: 3,
        code: "    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64)'}",
        concept: "HTTP Header Spoofing",
        explanation: "Sets a custom User-Agent string to mimic a standard web browser visit and prevent anti-bot blocking.",
        vivaQuestion: "Why do websites block requests that lack a proper 'User-Agent' header?",
        vivaAnswer: "Websites do this to prevent scraper scripts and malicious bots from draining bandwidth, since default python scripts announce themselves as 'python-requests'."
      },
      {
        lineNumber: 4,
        code: "    res = requests.get('https://example-listings.com', headers=headers)",
        concept: "Raw Document Pull",
        explanation: "Issues a synchronous HTTP GET command to download the raw HTML source of the listing index.",
        vivaQuestion: "What HTTP status code checks should you execute here?",
        vivaAnswer: "We must verify if the response is 200 OK. A code like 403 Forbidden or 404 Not Found indicates that the scraper is blocked or requesting an invalid URL."
      },
      {
        lineNumber: 5,
        code: "    soup = BeautifulSoup(res.content, 'html.parser')",
        concept: "HTML Tree Parsing Engine",
        explanation: "Compiles the HTML string into a queryable BeautifulSoup DOM object using the fast native parser.",
        vivaQuestion: "What other parsing engines can BeautifulSoup use besides 'html.parser'?",
        vivaAnswer: "It can use 'lxml' (extremely fast and written in C) or 'html5lib' (very lenient, parses HTML exactly like a web browser would, though slower)."
      },
      {
        lineNumber: 6,
        code: "    for item in soup.find_all('div', class_='listing-card'):",
        concept: "DOM Node Query Iteration",
        explanation: "Queries the tree for all div tags marked with the custom class name 'listing-card' and loops through each node.",
        vivaQuestion: "How do class selectors in BeautifulSoup find_all work?",
        vivaAnswer: "Since 'class' is a reserved keyword in Python, BeautifulSoup uses the parameter name 'class_' (with an underscore) to look up HTML class properties."
      },
      {
        lineNumber: 7,
        code: "        title = item.find('h3', class_='title').text.strip()",
        concept: "Text Node Slicing",
        explanation: "Extracts the text content from the h3 tag inside the card, using strip() to purge raw trailing tabs and carriage returns.",
        vivaQuestion: "Why is '.strip()' critically needed when fetching HTML node text?",
        vivaAnswer: "Web markup is packed with hidden formatting spaces, line breaks, and tabs. Stripping isolates pure textual values cleanly before syncing to a database."
      },
      {
        lineNumber: 8,
        code: "        price = item.find('span', class_='price').text.replace('₹', '')",
        concept: "String Value Cleaning",
        explanation: "Extracts price text and deletes currency symbols, preparing the string for numerical casting.",
        vivaQuestion: "What precaution should you take if a card is missing a price node?",
        vivaAnswer: "If a card is missing the node, .find() returns None, and calling .text on None throws an AttributeError. We must protect it with an if-statement or try block."
      },
      {
        lineNumber: 9,
        code: "        send_telegram_alert(f'New Listing: {title} - ₹{price}')",
        concept: "Integration Trigger",
        explanation: "Fires a call to push the cleaned listing details out to users instantly via the Telegram API.",
        vivaQuestion: "How does the telegram alert method work underneath?",
        vivaAnswer: "It makes an HTTP POST request to 'https://api.telegram.org/bot<TOKEN>/sendMessage' containing the target chat_id and message text."
      },
      {
        lineNumber: 10,
        code: "scrape_real_estate()",
        concept: "Entry-Point Trigger",
        explanation: "Executes the scraper module immediately upon execution.",
        vivaQuestion: "How can you automate this script to run every morning at 9:00 AM?",
        vivaAnswer: "I can set up a Linux Cron job (e.g., '0 9 * * * /usr/bin/python3 scraper.py') or use an async scheduling library like APScheduler or celery."
      }
    ]
  }
];
