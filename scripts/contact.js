// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <p> element that reads "Thank you for your message" in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.



/* global $ */
$(function () {
  $('#submit-button').on('click', function (e) {
    e.preventDefault();

    let msgStr = '<p id="submit-message">Thank you for your message!</p>';
    $('#contact-page').html(msgStr);
    $('#submit-message').css({
      'font-size': '24px',
      'text-align': 'center',
      'margin-top': '25px'
    });
  });
});