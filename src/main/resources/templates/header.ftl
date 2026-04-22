<header class="header_container new-header-outer crmheader">
   <div class="header-inner-main">
      <div class="nav-top-box pull-left">
         <div class="iconmentpt menutoggleicon d-none">
            <svg width="17" height="10" viewBox="0 0 17 10" fill="none" xmlns="http://www.w3.org/2000/svg">
               <path fill-rule="evenodd" clip-rule="evenodd"
                  d="M0 0.75C0 0.335786 0.335786 0 0.75 0H15.75C16.1642 0 16.5 0.335786 16.5 0.75C16.5 1.16421 16.1642 1.5 15.75 1.5H0.75C0.335786 1.5 0 1.16421 0 0.75Z"
                  fill="#0F1425" fill-opacity="0.44" />
               <path fill-rule="evenodd" clip-rule="evenodd"
                  d="M0 4.91675C0 4.50253 0.335786 4.16675 0.75 4.16675H15.75C16.1642 4.16675 16.5 4.50253 16.5 4.91675C16.5 5.33096 16.1642 5.66675 15.75 5.66675H0.75C0.335786 5.66675 0 5.33096 0 4.91675Z"
                  fill="#0F1425" fill-opacity="0.44" />
               <path fill-rule="evenodd" clip-rule="evenodd"
                  d="M0 9.0835C0 8.66928 0.335786 8.3335 0.75 8.3335H15.75C16.1642 8.3335 16.5 8.66928 16.5 9.0835C16.5 9.49771 16.1642 9.8335 15.75 9.8335H0.75C0.335786 9.8335 0 9.49771 0 9.0835Z"
                  fill="#0F1425" fill-opacity="0.44" />
            </svg>
         </div>
         <div class="nav-main-title"> <a href="/" class="logo"><img src="/images/vector-log.png" alt=""></a>
         </div>
      </div>
      <div class="top-nav-right float-right">
         <ul class="headmenus d-none">
            <li>
               <a href="javascript:void(0);" class="notification">
                  <span class="bages">6</span>
                  <i class="zc-icon-49"></i>
               </a>
            </li>
         </ul>
      <#assign name=userDetails.fullName!'User${userDetails.id?c}'>
        <ul class="profilepanel ">
           <li class="profile_wrap dropdownsubmenud">
              <a href="javascript:void(0);" class="myacclick">
                 <#if (name?last_index_of(' ')) == -1>
                     ${name[0]}
                  <#else>
                     ${name[0] + name[name?last_index_of(' ')+1]} 
                  </#if>
              </a>
           </li>
        </ul>
      </div>
   </div>
</header>