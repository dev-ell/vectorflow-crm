<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign Up - SunCRM</title>
    <link rel="stylesheet" type="text/css" href="/css/user/signup.css">
  </head>
  <body>
    <div class="signup-container">
      <div class="logo">SunCRM</div>
      <h2 style="text-align: center; margin-bottom: 30px; color: #333;">Create Your Account</h2>
      <form action="/signup" method="POST">
        <div class="form-group">
          <label for="fullName">Full Name</label>
          <input type="text" id="fullName" name="fullName"  value="${registerUserDto.fullName!''}" required>
        </div>
        <div class="form-group">
          <label for="email">Email Address</label>
          <input type="email" id="email" name="email" value="${registerUserDto.email!''}" required>
        </div>
        <div class="form-group">
          <label for="password">Password</label>
          <input type="password" id="password" name="password" value="${registerUserDto.mobile!''}" required>
        </div>
        <div class="form-group">
          <label for="confirmPassword">Confirm Password</label>
          <input type="password" id="confirmPassword" name="confirmPassword" value="${registerUserDto.password!''}" required>
        </div>
        <input type="submit" value="Sign Up">
      </form>
      <div class="login-link">
        Already have an account? <a href="/login">Log in here</a>
      </div>
    </div>
  </body>
</html>