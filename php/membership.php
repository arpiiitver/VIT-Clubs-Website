<!DOCTYPE html>
<html lang="en">
  <head>
    <!-- basic -->
    <meta charset="utf-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <!-- mobile metas -->
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="viewport" content="initial-scale=1, maximum-scale=1" />
    <!-- site metas -->
    <title>Membership</title>
    <meta name="keywords" content="" />
    <meta name="description" content="" />
    <meta name="author" content="" />
    <!-- bootstrap css -->
    <link rel="stylesheet" href="css/bootstrap.min.css" />
    <!-- style css -->
    <link rel="stylesheet" href="css/style.css" />
    <!-- responsive-->
    <link rel="stylesheet" href="css/responsive.css" />
    <!-- awesome fontfamily -->
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
    />
    <!--[if lt IE 9]>
      <script src="https://oss.maxcdn.com/html5shiv/3.7.3/html5shiv.min.js"></script>
      <script src="https://oss.maxcdn.com/respond/1.4.2/respond.min.js"></script
    ><![endif]-->
  </head>
  <!-- body -->

  <body class="main-layout">
    <!-- loader  -->
    <div class="loader_bg">
      <div class="loader"><img src="images/loading.gif" alt="" /></div>
    </div>
    <!-- end loader -->
    <div id="mySidepanel" class="sidepanel">
      <a href="javascript:void(0)" class="closebtn" onclick="closeNav()">×</a>
      <a class="active" href="index.html">Home</a>
      <a href="about.html">About</a>
      <a href="membership.php">Request</a>
    </div>
    <!-- header -->
    <header>
      <!-- header inner -->
      <div class="head-top">
        <div class="container-fluid">
          <div class="row d_flex">
            <div class="col-sm-3">
              <div class="logo"></div>
            </div>
            <div class="col-sm-9">
              <ul class="email text_align_right">
                <li>
                  <a href="#" onclick="vc_login_out()"
                    ><i
                      id="vc_id_login"
                      class="fa fa-user"
                      style="font-size: 30px; color: black"
                      aria-hidden="true"
                    ></i
                  ></a>
                </li>
                <li>
                  <a href="#"
                    ><i
                      class="fa fa-search"
                      style="font-size: 35px"
                      aria-hidden="true"
                    ></i
                  ></a>
                </li>
                <li>
                  <button class="openbtn" onclick="openNav()">
                    <img src="images/menu_btn.png" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <had
        ><title>Membership Table</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="stylesheet" href="request_style.css" />
      </had>
      <body>
        <div class="table-box">
          <div class="table-row table-head">
            <div class="table-cell first-cell">
              <p>Sr No</p>
            </div>
            <div class="table-cell">
              <p>Club Name</p>
            </div>
            <div class="table-cell last-cell">
              <p>Status</p>
            </div>
          </div>
        <div>
          <?php
                include("config.php");
                $pageStr="";
                if(!isset($_COOKIE['vc_ck_user_Id']))
                {
                    $pageStr = "<div class='table-row'> <div class='table-cell'>" .
                    "<p><h2 style='color: red'>You Have No Membership</h2></p></div>";
                }
                else{
                  $userId = $_COOKIE['vc_ck_user_Id'];
                  $result = mysqli_query($con,"SELECT * FROM registry WHERE User_Id='$userId'") or die("Select Error");
                  $count =1;
                  while($row = mysqli_fetch_assoc($result)){
                         $pageStr =  "<div class='table-row'> <div class='table-cell first-cell'>" .
                                      "<p>" . ($count) . "</p></div>" .
                                      "<div class='table-cell'> <a href='#'>" .
                                     "<b>". $row['Clubs'] . "</b> </a> </div>" .
                                    "<div class='table-cell last-cell'>" .
                                    "<p>" . $row['Status'] . "</p> </div>";
                        $count = $count+1;
                  }
                }
              $pageStr = $pageStr . "</div>";
              echo $pageStr;
            ?>
          </div>
        </div>
        </div>
      </body>

      <footer>
       <div class="footer">
          <div class="container">
            <div class="row">
              <div class="col-md-8 offset-md-2">
                <h3>Follow Us</h3>
                <ul class="social_icon text_align_center">
                  <li>
                    <a href="Javascript:void(0)"
                      ><i class="fa fa-facebook-f"></i
                    ></a>
                  </li>
                  <li>
                    <a href="Javascript:void(0)"
                      ><i class="fa fa-twitter"></i
                    ></a>
                  </li>
                  <li>
                    <a href="Javascript:void(0)"
                      ><i class="fa fa-linkedin" aria-hidden="true"></i
                    ></a>
                  </li>
                  <li>
                    <a href="Javascript:void(0)"
                      ><i class="fa fa-instagram" aria-hidden="true"></i
                    ></a>
                  </li>
                  <li>
                    <a href="Javascript:void(0)"
                      ><i class="fa fa-youtube-play" aria-hidden="true"></i
                    ></a>
                  </li>
                </ul>
                <div class="conta text_align_center">
                  <ul>
                    <li>
                      <a href="Javascript:void(0)"
                        ><img src="images/call.png" alt="#" /> +91-1234567890
                      </a>
                    </li>
                    <li>
                      <a href="Javascript:void(0)"
                        ><img src="images/mall.png" alt="#" /> vclub@gmail.com
                      </a>
                    </li>
                  </ul>
                </div> 
              </div>
              <div class="col-md-8 offset-md-2">
                <div class="menu_bottom text_align_center">
                  <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About</a></li>
                    <li><a href="membership.php">Membership</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div class="copyright text_align_center">
            <div class="container">
                <div class="row">
                    <div class="col-md-8 offset-md-2">
                       <p style="color:azure;">© 2024 All Rights Reserved. VClub Dev Team </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
      </footer>
      <!-- end footer -->
      <!-- Javascript files-->
      <script src="js/jquery.min.js"></script>
      <script src="js/bootstrap.bundle.min.js"></script>
      <script src="js/jquery-3.0.0.min.js"></script>
      <script src="js/custom.js"></script>
      <script src="js/js.cookie.min.js"></script>
      <script src="js/vclub.js"></script>
      <script>
        vc_membership_setup()
      </script>
    </header>
  </body>
</html>
