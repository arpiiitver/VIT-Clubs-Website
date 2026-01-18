/*---------------------------------------------------------------------
    File Name: vclub.js
---------------------------------------------------------------------*/
var vc_logged_in = false
var vc_logged_in_userName = null
var vc_logged_in_userId = null

var vc_cookie_userName = 'vc_ck_user_name'
var vc_cookie_userId = 'vc_ck_user_Id'

function vc_setLoginStatus() {
  let loginEl = $('#vc_id_login')
  loginEl[0].style.fontSize = vc_logged_in ? '35px' : '30px'
  loginEl[0].style.color = vc_logged_in ? 'blue' : 'black'
}

function vc_check_logIn_status() {
  let cookie_userName = Cookies.get(vc_cookie_userName)
  let cookie_userId = Cookies.get(vc_cookie_userId)
  vc_logged_in = cookie_userName != null && cookie_userId != null
}

function vc_login_out() {
  if (vc_logged_in) {
    let answer = confirm('Do you want to Logout')
    if (answer) vc_logout()
  } else vc_login()
  vc_setLoginStatus()
}
function vc_json_res_handler(data, status) {
  if (status == 'success') {
    return JSON.parse(data)
  }
  return null
}
function vc_login() {
  vc_logged_in = false
  var formValues = $(this).serialize()
  if(formValues ==null || formValues==""){
    window.location.replace("login.php")
    return;
  }
  $.ajaxSetup({ async: false })
  //  $.post('login.php', formValues, function (data, status) {
  $.get('data/test/RohitAhuja/login.dat', function (data, status) {
    // Display the returned data in browser
    let response = vc_json_res_handler(data, status)
    if (response != null) {
      Cookies.set(vc_cookie_userName, response.userName)
      Cookies.set(vc_cookie_userId, response.userId)
      vc_logged_in = true
    }
  })
  $.ajaxSetup({ async: true })
}
function vc_logout() {
  vc_logged_in = false
  Cookies.remove(vc_cookie_userName)
  Cookies.remove(vc_cookie_userId)
  let cookie_userName = Cookies.get(vc_cookie_userName)
  let cookie_userId = Cookies.get(vc_cookie_userId)
  window.location.replace('index.html')
}
function vc_populate_membership(membershipdata) {
  if (membershipdata != null) {
    let loginEl = $('#vc_id_membership')
    let newEl = ''
    for (let count = 0; count < membershipdata.length; ++count) {
      newEl += "<div class='table-row'>"
      newEl += "<div class='table-cell first-cell'>"
      newEl += '<p>' + (count + 1) + '</p></div>'
      newEl += "<div class='table-cell'> <a href='#'>"
      newEl += '<b>' + membershipdata[count].club_name + '</b> </a> </div>'
      newEl += "<div class='table-cell last-cell'>"
      newEl += '<p>' + membershipdata[count].reg_staus + '</p> </div>'
      newEl += '</div>'
    }
    loginEl[0].innerHTML = newEl
  }
}

function vc_membership_setup() {
  let userid = Cookies.get(vc_cookie_userId)
  if (userid != null) {
    $.get('data/test/' + userid + '/membership.dat', function (data, status) {
      // $.get('membership?userid=' + userid , function (data, status) {
      // Display the returned data in browser
      vc_populate_membership(vc_json_res_handler(data, status))
    })
  } else {
    vc_populate_membership(null)
  }
}

/*function vc_setCookie(key, value, expiry) {
  var expires = new Date()
  expires.setTime(expires.getTime() + expiry * 24 * 60 * 60 * 1000)
  document.cookie =
    key + '=' + value + ';path=/' + ';expires=' + expires.toUTCString()
}

function vc_getCookie(key) {
  var keyValue = document.cookie.match('(^|;) ?' + key + '=([^;]*)(;|$)')
  return keyValue ? keyValue[2] : null
}
function vc_eraseCookie(key) {
  var keyValue = getCookie(key)
  vc_setCookie(key, keyValue, '-1')
}*/

vc_check_logIn_status()
vc_setLoginStatus()
