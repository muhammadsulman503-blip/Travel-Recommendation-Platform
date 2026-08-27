const destinations = [
    {
        name: "Maldives",
        category: "beaches",
        description: "Relax on beautiful beaches and enjoy crystal-clear waters.",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Bali",
        category: "temples",
        description: "Explore beautiful temples, culture, beaches and nature.",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Pakistan",
        category: "countries",
        description: "Discover mountains, valleys, historical sites and diverse cultures.",
        image: "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Thailand",
        category: "beaches",
        description: "Enjoy tropical beaches, islands and exciting adventures.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Japan",
        category: "temples",
        description: "Experience ancient temples, modern cities and Japanese culture.",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80"
    }
];


function displayRecommendations(items) {

    const results = document.getElementById("results");

    if (items.length === 0) {

        results.innerHTML = `
            <p>No destinations found.
            Try searching for beaches, temples, countries,
            Maldives, Bali, Pakistan or Japan.</p>
        `;

        return;
    }

    results.innerHTML = items.map(destination => {

        return `
            <div class="destination-card">

                <img
                    src="${destination.image}"
                    alt="${destination.name}"
                >

                <div class="destination-card-content">

                    <h3>${destination.name}</h3>

                    <p>
                        ${destination.description}
                    </p>

                </div>

            </div>
        `;

    }).join("");
}


function showRecommendations() {

    displayRecommendations(destinations);

    document
        .getElementById("recommendations")
        .scrollIntoView({
            behavior: "smooth"
        });
}


function searchRecommendations() {

    const searchInput =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase()
            .trim();

    if (searchInput === "") {

        displayRecommendations(destinations);

        return;
    }

    const filteredDestinations =
        destinations.filter(destination => {

            return (
                destination.name
                    .toLowerCase()
                    .includes(searchInput)

                ||

                destination.category
                    .toLowerCase()
                    .includes(searchInput)

                ||

                destination.description
                    .toLowerCase()
                    .includes(searchInput)
            );

        });

    displayRecommendations(filteredDestinations);

    document
        .getElementById("recommendations")
        .scrollIntoView({
            behavior: "smooth"
        });
}


function clearSearch() {

    document
        .getElementById("searchInput")
        .value = "";

    document
        .getElementById("results")
        .innerHTML = `
            <p>
                Search for a destination or click
                "Explore Recommendations".
            </p>
        `;
}


document
    .getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you! Your message has been submitted.");

        this.reset();

    });
