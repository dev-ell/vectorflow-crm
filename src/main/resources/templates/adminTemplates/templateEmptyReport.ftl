<#include "/main.ftl">
<@mainFrame title="Templates">
   <main class="wrapper-outer crm-main-wrapper super-admin-main zc-responsive-pages">

      <div class="main-inner nomargin emptytempwrap">


         <div class="zctabcontent innertemplate zc-empty-wrap">
            <div class="adminform">
               <form>
                  <div class="admincheckbar mb0">

                     <div class="vectortooltiphover">
                        <a href="pipeline-empty.html" class="backbtn zc-hover-icon">
                           <i class="zc-icon-22"></i>
                        </a>
                        <!-- <span class="vector-tootip">Back to Role</span>  -->
                     </div>

                     <div class="steplistwrap">
                        <ul class="d-flex">
                           <li class="done">
                              <div onclick="location.href='javascript:void(0);';">
                                 <div class="line">
                                    <span class="cricle"></span>
                                 </div>
                                 <div class="text-step">Define</div>
                              </div>
                           </li>
                           <li class="done">
                              <div onclick="location.href='javascript:void(0);';">
                                 <div class="line">
                                    <span class="cricle"><span class="sonar-wave sonar-wave1"></span>
                                       <span class="sonar-wave sonar-wave2"></span>
                                       <span class="sonar-wave sonar-wave3"></span></span>
                                 </div>
                                 <div class="text-step">Roles </div>
                              </div>
                           </li>
                           <li class="done">
                              <div onclick="location.href='javascript:void(0);';">
                                 <div class="line">
                                    <span class="cricle"></span>
                                 </div>
                                 <div class="text-step">Modules </div>
                              </div>
                           </li>
                           <!-- <li class="">
                              <div onclick="location.href='javascript:void(0);';">
                                 <div class="line">
                                    <span class="cricle"></span>
                                 </div>
                                 <div class="text-step">Conversion Mapping</div>
                              </div>
                           </li> -->
                           <li class="done">
                              <div onclick="location.href='javascript:void(0);';">
                                 <div class="line">
                                    <span class="cricle"></span>
                                 </div>
                                 <div class="text-step">Pipeline</div>
                              </div>
                           </li>
                           <li class="active">
                              <div onclick="location.href='javascript:void(0);';">
                                 <div class="line">
                                    <span class="cricle"></span>
                                 </div>
                                 <div class="text-step">Reports</div>
                              </div>
                           </li>
                           <li class="">
                              <div onclick="location.href='javascript:void(0);';">
                                 <div class="line">
                                    <span class="cricle"></span>
                                 </div>
                                 <div class="text-step">Dashboards</div>
                              </div>
                           </li>
                        </ul>
                     </div>


                  </div>
                  <div class="zc-empty-outer">
                     <div class="zc-empty-group">
                        <div class="img_cont">
                           <img src="/images/noreport.svg" alt="report">
                        </div>
                        <div class="zc-empty-group-content">
                           <h2>No reports yet</h2>
                           <p>This page helps businesses make informed decisions and track performance.</p>
                        </div>
                        <a href="report.html" class="zc-empty-btn">
                           <i>
                              <svg width="20" height="21" viewBox="0 0 20 21" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                 <path d="M5 10.5H15" stroke="white" stroke-width="1.5" stroke-linecap="round"
                                    stroke-linejoin="round" />
                                 <path d="M10 15.5V5.5" stroke="white" stroke-width="1.5" stroke-linecap="round"
                                    stroke-linejoin="round" />
                              </svg>
                           </i>
                           New Report</a>
                     </div>
                  </div>
               </form>
            </div>

         </div>
      </div>
   </main>

</@mainFrame>

<script>
    var enablePagination = false;
</script>
<script src="/js/crm/templates.js"></script>