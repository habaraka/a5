# A5
## Authors
Names: [Hanin Ali Barakat]

Emails: [Habaraka@uci.edu]

group: A5 5

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
Ionic and Angular, along with TypeScript, HTML, and SCSS.


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.

Make sure Node.js and npm are installed. Install the Ionic CLI if it is not already installed using:

npm install -g @ionic/cli

Navigate to the Anteaterperks project folder, which contains the package.json file, and run:

npm install

Then, run:

ionic serve

the app will run on browser



3. How long, in hours, did it take you to complete this assignment?
12 hours



4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.

I used ChatGPT as my online resource, I used it to help structure my project based on the ideas I had in mind, I also used it as a tuter to implement the models and data strictly on my own.I also used it for debugging, implementation assistance, and improving my interface.

Query:

I want to build an app to track restaurants around UCI and their reward points. I know I would need restaurant data stored, and rewards and purchases should also be tracked. What do you suggest I also include? Don't provide code; I want you to tutor me into coding it using a digital book approach.

ChatGPT answer:

ChatGPT created a digital book with chapters to help me complete the project. It explained the concepts, provided examples of how to implement data and model files, and explained the differences between static and changing data. I also used it to confirm the accuracy of my implementation.

Query:

How can I ensure that data gets stored locally? There is Capacitor Preferences, which we used in A4. Can you explain how to use it using the same digital book approach?

ChatGPT answer:

It helped me understand Capacitor Preferences and asynchronous data storage. It also helped me verify, debug, and improve my implementation.

Query:

I want the rewards page to display a list where the user can select a restaurant, redeem points, and then access and use the voucher. How can I do that with my HTML and CSS?

ChatGPT answer:

It explained how I could structure my HTML and CSS and provided implementation assistance. It also helped ensure that my code met my desired design through continuous debugging and refinement.

Query:

Check my README file for any missing information and ensure that I satisfied all project requirements.

ChatGPT answer:

It enhanced my README wording and made it more concise without changing much of my original wording. It also helped me review my assignment against the project requirements and prepare it for submission.



5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
None, I didn't consult other individuals.



## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

11/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

In my app, I used a color scheme consisting of navy blue, gold, and light gray, along with the Plus Jakarta Sans font. I also customized the default Ionic components by applying rounded corners, margins, padding, and custom card and button styling throughout the app. I used gold to emphasize the user's points and navy blue for important text and interactive elements.



### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.

In my app, I created a reusable header component that displays the app name (AnteaterPerks) at the top of each page. This allows me to maintain a consistent header throughout the app without having to rewrite the same code for every page.



9. pages.

My app consists of three main pages:

- Home: Allows users to view their total points, points collected at each restaurant, and their progress toward earning rewards.

- Log Points: Allows users to select a restaurant, enter the amount spent, and collect points based on that restaurant's point system.

- Rewards: Allows users to view available rewards, redeem them using their collected points, and access previously redeemed rewards.

Users can navigate between these three pages using the navigation bar at the bottom of the app.


10. interactive feature(s).

The main interactive feature of my app is the ability to collect and redeem loyalty points. Users can select a restaurant and enter their purchase amount, and the app automatically calculates how many points they earned based on the restaurant's point system.

Users can also redeem rewards when they have enough points, which deducts the required points from their balance. Once a reward is redeemed, the user can access its voucher and mark it as used. The app updates the user's points, reward availability, and redemption history based on these interactions.



### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

In my app, I implemented the "Back up logged data to device storage" feature. Using Capacitor Preferences, I was able to store users' purchase transactions and redeemed rewards by converting the data into JSON strings and retrieving it when the app is reopened. Through this data storage feature, users can log purchases, collect points, and redeem rewards at any time while still having access to their data after refreshing or reopening the app. This prevents users from having to re-log their purchases every time they enter the app. I believe this feature is especially important for my app because
collecting points happens across multiple visits. Without persistent storage, the app would lose its main purpose.




### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

The two design principles I prioritized in my app were user experience design and responsive design. Since the purpose of my app is to simplify collecting and redeeming loyalty points, I wanted it to be easy to navigate and require minimal steps to complete an action. I achieved this through consistent navigation, restaurant logos, visible point balances, progress bars, and clear reward statuses. Additionally, since my app primarily targets college students who frequently visit restaurants and cafes around campus, I wanted it to be accessible on both phones and laptops. I used flexible layouts, consistent spacing, and Ionic components to keep the interface readable and usable across different screen sizes.




note: AnteaterPerks is a prototype. The restaurant point systems and rewards are simulated and are not connected to the restaurants' actual loyalty programs.