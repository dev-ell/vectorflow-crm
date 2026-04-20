<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign In - SunCRM</title>
    <link rel="stylesheet" type="text/css" href="/css/user/login.css">
</head>
<body>
    <div class="signin-container">
        <div class="logo">SunCRM</div>
        <h2 style="text-align: center; margin-bottom: 30px; color: #333;">Sign In to Your Account</h2>
        <form action="/login" method="POST">
            <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" value="<#if loginRequest??>${loginRequest.email!''}</#if>" required>
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password"  value="<#if loginRequest??>${loginRequest.password!''}</#if>" required>
            </div>
            <input type="submit" value="Sign In">
        </form>
        <div class="signup-link">
            Don't have an account? <a href="/signup">Sign up here</a>
        </div>
    </div>
</body>
</html>