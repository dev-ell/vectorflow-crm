<div id="associationsTab" class="zctabcontent titleborderremove d-none">
  <div class="zccontenttop">
    <div class="zcactive">
      <span>This <#list modulesList as module>
          <#if module.id==moduleId>${module.label}</#if>
        </#list> is associated with</span>
    </div>
  </div>
  <div class="zc-tablewrap">
    <table class="hovertable associations-modules">
      <tbody>
      </tbody>
    </table>
  </div>
</div>