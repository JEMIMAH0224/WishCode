const footerElement = document.querySelector('.site-footer');

const fetchFooter = async () => {
  try {
    const response = await fetch('components/footer.html'); // fetch the footer content
    const template = await response.text(); // get the text from the response
    footerElement.innerHTML = template; // insert it into the footer element
  } catch (error) {
    console.log(error);
  }
};

fetchFooter(); // call to fetch footer
