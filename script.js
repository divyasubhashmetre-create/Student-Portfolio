
// STUDENT PORTFOLIO WEBSITE
// JavaScript and jQuery Functions

$(document).ready(function () {

    // 1. Show and hide About Me section

    $("#aboutBtn").click(function () {

        $("#aboutInfo").slideToggle(500);

        if ($(this).text() === "Know More About Me") {
            $(this).text("Show Less");
        } else {
            $(this).text("Know More About Me");
        }

    });

    // 2. Navigation hover effect

    $("nav a").hover(
        function () {
            $(this).css("opacity", "0.8");
        },
        function () {
            $(this).css("opacity", "1");
        }
    );

    // 3. Welcome message

    console.log("Welcome to My Student Portfolio!");

    // 4. Highlight table rows on hover

    $("table tr").hover(
        function () {
            $(this).css("background-color", "#e3f2fd");
        },
        function () {
            $(this).css("background-color", "");
        }
    );

});

// 5. Print functionality

function printPage() {
    window.print();
}
