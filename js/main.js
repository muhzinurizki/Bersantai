(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.nav-bar').addClass('sticky-top');
        } else {
            $('.nav-bar').removeClass('sticky-top');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Header carousel
    $(".header-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        items: 1,
        dots: true,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 24,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            992:{
                items:2
            }
        }
    });

    // Search functionality
    function initializeSearch() {
        const searchBtn = $('.search-btn, button:contains("Search")');
        const searchKeyword = $('input[placeholder="Search Keyword"]');
        const propertyType = $('select:has(option:contains("Property Type"))');
        const location = $('select:has(option:contains("Location"))');

        searchBtn.on('click', function(e) {
            e.preventDefault();
            performSearch();
        });

        // Enter key search
        searchKeyword.on('keypress', function(e) {
            if (e.which === 13) {
                e.preventDefault();
                performSearch();
            }
        });
    }

    function performSearch() {
        const keyword = $('input[placeholder="Search Keyword"]').val().toLowerCase();
        const selectedType = $('select:has(option:contains("Property Type"))').val();
        const selectedLocation = $('select:has(option:contains("Location"))').val();

        // Filter property items
        $('.property-item').each(function() {
            const $item = $(this);
            const title = $item.find('h5:last, a.h5').text().toLowerCase();
            const location = $item.find('p:contains("Jl.")').text().toLowerCase();
            const type = $item.find('.position-absolute.start-0.bottom-0').text().toLowerCase();

            let showItem = true;

            // Filter by keyword
            if (keyword && !title.includes(keyword) && !location.includes(keyword)) {
                showItem = false;
            }

            // Filter by type (if not default option)
            if (selectedType && selectedType !== 'Property Type' && !type.includes(selectedType.toLowerCase())) {
                showItem = false;
            }

            // Filter by location (if not default option)
            if (selectedLocation && selectedLocation !== 'Location' && !location.includes(selectedLocation.toLowerCase())) {
                showItem = false;
            }

            if (showItem) {
                $item.closest('.col-lg-4, .col-md-6').show();
            } else {
                $item.closest('.col-lg-4, .col-md-6').hide();
            }
        });

        // Show search results message
        showSearchResults(keyword, selectedType, selectedLocation);
    }

    function showSearchResults(keyword, type, location) {
        const visibleItems = $('.property-item:visible').length;
        let searchMessage = `Menampilkan ${visibleItems} properti`;
        
        if (keyword || (type && type !== 'Property Type') || (location && location !== 'Location')) {
            searchMessage += ' untuk pencarian';
            if (keyword) searchMessage += ` "${keyword}"`;
            if (type && type !== 'Property Type') searchMessage += ` tipe: ${type}`;
            if (location && location !== 'Location') searchMessage += ` lokasi: ${location}`;
        }

        // Remove existing search message
        $('.search-results-message').remove();
        
        // Add search message
        $('.property-item').first().closest('.container').prepend(
            `<div class="search-results-message alert alert-info">${searchMessage}</div>`
        );
    }

    // Property detail navigation
    function initializePropertyLinks() {
        $('.property-item a[href=""]').each(function() {
            const $link = $(this);
            const propertyTitle = $link.text() || $link.find('img').attr('alt') || 'Property';
            const propertyId = propertyTitle.toLowerCase().replace(/[^a-z0-9]/g, '-');
            $link.attr('href', `property-detail.html?id=${propertyId}`);
        });
    }

    // Initialize all functions when document is ready
    $(document).ready(function() {
        initializeSearch();
        initializePropertyLinks();
    });
    
})(jQuery);

