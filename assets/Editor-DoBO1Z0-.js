import{_ as c}from"./BasicForm.vue_vue_type_script_setup_true_lang-dzS2Mg1g.js";import"./BasicForm.vue_vue_type_style_index_0_lang-BvLvYj5H.js";import"./componentMap-B5c2JKZ_.js";import{aO as d,al as f}from"./entry/index-C5qpBOy1.js";import{P as _}from"./index-o7CPi7DH.js";import{M as a,C as i}from"./index-CKC1A3Yo.js";import{d as g,Z as b,a7 as h,a8 as n,k as s,u as o,l as p}from"./vue-Qi8PTkHY.js";import"./FormItem.vue_vue_type_script_lang-y0rnWqGy.js";import"./helper-BLhMqOHD.js";import"./antd-DJoR3b2C.js";import"./index-Kr3emYKL.js";import"./useWindowSizeFn-DvNZsilJ.js";import"./useFormItem-Cuu4E-B6.js";import"./RadioButtonGroup.vue_vue_type_script_setup_true_lang-Dck7gdO2.js";import"./index-CGJS5vLH.js";import"./uuid-D0SLUWHI.js";import"./useSortable-lyGy1MGM.js";import"./download-BRpzUnFa.js";import"./base64Conver-bBv-IO2K.js";import"./index-BP0DlKB-.js";import"./IconPicker.vue_vue_type_script_setup_true_lang-DupQ2Wcd.js";import"./copyTextToClipboard-BrS5XRwh.js";import"./index-C8324_8e.js";import"./index-Jolk7GFB.js";import"./useContentViewHeight-Bo8m7vu1.js";import"./onMountedOrActivated-6-rz2yRm.js";const A=g({__name:"Editor",setup(C){const m=[{field:"title",component:"Input",label:"title",defaultValue:"标题",rules:[{required:!0}]},{field:"JSON",component:"Input",label:"JSON",defaultValue:`{
        "name":"BeJson",
        "url":"http://www.xxx.com",
        "page":88,
        "isNonProfit":true,"
        address:{ 
            "street":"科技园路.",
            "city":"江苏苏州",
            "country":"中国"
        },
}`,rules:[{required:!0,trigger:"blur"}],render:({model:e,field:t})=>p(i,{value:e[t],mode:a.JSON,onChange:r=>{e[t]=r},config:{tabSize:10}})},{field:"PYTHON",component:"Input",label:"PYTHON",defaultValue:`def functionname( parameters ):
   "函数_文档字符串"
   function_suite
   return [expression]`,rules:[{required:!0,trigger:"blur"}],render:({model:e,field:t})=>p(i,{value:e[t],mode:a.PYTHON,onChange:r=>{e[t]=r}})}],{createMessage:u}=f();function l(e){u.success("click search,values:"+JSON.stringify(e))}return(e,t)=>(b(),h(o(_),{title:"代码编辑器组件嵌入Form示例"},{default:n(()=>[s(o(d),{title:"代码编辑器组件"},{default:n(()=>[s(o(c),{labelWidth:100,schemas:m,actionColOptions:{span:24},baseColProps:{span:24},onSubmit:l})]),_:1})]),_:1}))}});export{A as default};
