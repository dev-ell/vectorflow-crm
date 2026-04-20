function validate() {
    event.preventDefault();
    return (
        validateEmail() &
        validateName()
    );
}

function validateEmailRegex(email) {
    var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
}

function validateEmailDatabase() {
    var f = document.getElementById("form");
    var error = document.getElementById("addressError");
    var email = $('#email').val();
    var $resultEmail = $("#emailResult");
    var boolean = false;
    if (validateEmailRegex(email)) {
        $.ajax({
            type: "POST",
            url: "/agents/validateAgentEmail",
            data: "email=" + email,
            dataType: 'text',
            async: false,
            success: function(msg) {
                if (msg == 'OK') {
                    $resultEmail.text("");
                    boolean = true;
                } else {
                    $resultEmail.text(email + " is already in use");
                    $resultEmail.css("color", "red");
                    boolean = false;
                }
            }
        });
        return boolean;
    } else {
        $resultEmail.text(email + " is not valid :(");
        $resultEmail.css("color", "red");
    }
    return false;
}

function validateEmail() {
    var f = document.getElementById("form");
    var error = document.getElementById("addressError");
    var $result = $("#result");
    var email = $("#email").val();
    $result.text("");

    if (validateEmailRegex(email)) {
        $result.text(email + " is valid :)");
        $result.css("color", "green");
        return true;

    } else {
        $result.text(email + " is not valid :(");
        $result.css("color", "red");
    }
    return false;
}

function validateNameRegex(name) {
    var retest = /^(?!\s)(?!.*\s$)(?=.*[a-zA-Z0-9])[a-zA-Z0-9 @#&_-]{2,}$/;
    return retest.test(name);
}

function validateName(event) {
    var $result1 = $(event + " #result1");
    var name = $(event + " #name").val().trim();
    $result1.text("");

    if (validateNameRegex(name) && name.length > 0) {
        $result1.text(name + " is valid :)");
        $result1.css("color", "green");
        return true;

    } else {
        $result1.text(name + " is not valid :(");
        $result1.css("color", "red");
        return false;
    }
}

function validateUrlRegex(url) {
    return /^(?:(?:https?|ftp):\/\/)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,})))(?::\d{2,5})?(?:\/\S*)?$/i.test(url);
}

function validateUrl() {
    var $result = $("#resultUrl");
    var url = $("#url").val();
    $result.text("");

    if (validateUrlRegex(url)) {
        $result.text(url + " is valid :)");
        $result.css("color", "green");
        return true;

    } else {
        $result.text(url + " is not valid :(");
        $result.css("color", "red");
    }
    return false;
}

function validateCompanyHandle(event) {
    var companyHandle = $(event + ' #companyHandle').val();
    var name = $(event + ' #name').val();
    var channelGroupValue = $(event + ' #channelGroupValue').val();
    var companyHandleResult = $(event + ' #companyHandleResult');
    var channelResult = $(event + ' #channelResult');
    var channelTypeResult = $(event + ' #channelTypeResult');
    var mob = /^[1-9]\d+$/;
    var boolean = false;
    if (channelGroupValue == null) {
        channelTypeResult.text(" channel type can't be empty");
        channelTypeResult.css("color", "red");
        return false;
    }

    if (mob.test(companyHandle) == false) {
        companyHandleResult.text("Enter a valid number");
        companyHandleResult.css("color", "red");
        return false;
    }

    $.ajax({
        type: "POST",
        url: "/channels/validateChannelCompanyHandle",
        data: "companyHandle=" + companyHandle + "&channelGroupValue=" + channelGroupValue + "&name=" + name,
        dataType: 'text',
        async: false,
        success: function(msg) {
            if (msg == 'OK') {
                channelResult.removeClass("error");
                $('.okbutton').removeAttr("disabled");
                companyHandleResult.text("");
                boolean = true;
            } else {
                if (msg == 'CH is already exists.') {
                    channelResult.text(companyHandle + " is already in use");
                    channelResult.css("color", "red");
                    boolean = false;
                } else {
                    if (msg == 'Name is already exists') {
                        channelResult.text(name + " is already in use");
                        channelResult.addClass("error");
                        channelResult.css("color", "red");
                        boolean = false;
                    } else {
                        channelResult.text(companyHandle + "&" + name + " is already in use");
                        channelResult.css("color", "red");
                        boolean = false;
                    }
                }
            }
        }
    });
    return boolean;
}

function passwordError() {
    var $passwordError = $("#password-error");
    $passwordError.text("");
    $passwordError.text(" is valid :)");
    $passwordError.css("color", "green");
    return true;
}

function validateChannels(event) {
    $.each($.validator.methods, function(key, value) {
        $.validator.methods[key] = function() {
            if (arguments.length > 0) {
                arguments[0] = $.trim(arguments[0]);
            }
            return value.apply(this, arguments);
        };
    });

    var validator = $(event + ' .allFormValidation').validate({
        ignore: 'input[type="button"],input[type="submit"], input:hidden',
    });
    var tab = $(".validatorForm:visible");
    var valid = true;
    $('input', tab).each(function(i, v) {
        valid = validator.element(v) && valid;
    });

    $('select', tab).each(function(i, v) {
        valid = validator.element(v) && valid;
    });
    return valid;
}

function allFormNameAndChannelValidations(event) {
    showResult();
    if (validateChannels(event) && validateName()) {
        return true;
    }
    return false;
}

function validationForAddAgents(event) {
    if (validateChannels(event)) {
        return validateEmailDatabase();
    } else {
        return false;
    }
}

function validationForAddChannels(event) {
    if (validateChannels(event)) {
        return validateCompanyHandle(event)
    } else {
        return false;
    }
}

function validationForSuperAdmin(event) {
    if (validateChannels(event)) {
        return validateEmail()
    } else {
        return false;
    }
}

function validationForSuperAdminChannels(event) {
    if (validateChannels(event)) {
        return validateUrl();
    } else {
        return false;
    }
}

$(document).ready(function() {
    $.validator.methods.pattern = function(value, element) {
        return (this.optional(element) || new RegExp(element.pattern).test(value));
    };
    $.validator.messages.pattern = "Invalid input entered.";
});

function validationForApi(event) {
    if (validateChannels(event)) {
        return validateUrl();
    } else {
        return false;
    }
}

function validationForSuperAdminTemplate(event) {
    if (validateChannels(event)) {
        return true;
    } else {
        return false;
    }
}

$('.nameValidate').on("keyup", function() {
    var name = $(this).val();
    if (name.length >= 4) {
        if (validateNameRegex(name)) {
            $(this).css("border-color", "green");
            $('.okbutton').removeAttr("disabled");
            return true;
        } else {
            $(this).css("border-color", "red");
            $('.okbutton').attr("disabled", "disabled");
            return false;
        }
    }

})