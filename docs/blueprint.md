# **App Name**: E-Vote Console

## Core Features:

- Voting Display Console: Presents the 'Digital Electronic Voting Machine' title and dynamic confirmation messages within a designated display box.
- Interactive Candidate List: Displays a vertical list of parties, each with their symbolic image, name, and a prominent 'Vote' button, with data potentially fetched from Firestore.
- Vote Submission & Feedback: Handles user vote selections by playing an auditory 'beep,' updating the display message to confirm the vote, and then disabling further voting for the current session.
- Firestore Vote Persistence: Securely stores each submitted vote in Firebase Firestore, including the party's name, a timestamp, and a unique vote identifier.
- Admin Results Dashboard: Provides a dedicated interface for administrators to view real-time vote counts for each party and visualize the results using an interactive bar chart.
- Responsive UI Adaptation: Ensures the voting interface and admin dashboard are fully responsive and optimized for display on both laptop and tablet screens.
- Synthetic Vote Data Generation: An AI tool on the admin panel to create realistic, simulated vote datasets for testing and demonstration, enabling easy population of the results dashboard without manual entry.

## Style Guidelines:

- Color scheme: Dark theme, reminiscent of a professional digital console, emphasizing focus and clarity.
- Primary accent color: A rich, vibrant blue (#649BDD) to highlight interactive elements and important information, ensuring contrast against darker backgrounds.
- Background color: A very dark, desaturated blue (#1F262E), providing a clean, minimal backdrop that enhances content legibility.
- Secondary accent color: A bright, modern purple (#B189F0) for subtle flair and to draw attention to secondary actions or informational cues.
- Headline and body font: 'Space Grotesk' (sans-serif), chosen for its modern, slightly technical aesthetic which aligns with a 'Digital Electronic Voting Machine' feel, while remaining highly legible for a professional interface.
- Utilize clean, scalable vector graphics (SVGs) for party symbols and UI elements to ensure crisp display across all screen sizes. Icons should be easily discernible and reinforce the 'election-style' theme.
- Implement a card-style layout for each candidate, arranging them in a clear, vertical list. Ensure generous spacing and large, touchscreen-friendly buttons for ease of interaction. The layout must be responsive, adapting smoothly to laptop and tablet screen dimensions.
- Incorporate subtle, smooth button animations for visual feedback on interaction. Focus on minimal, performant transitions to maintain a professional and fluid user experience.