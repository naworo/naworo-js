import {uiIcon} from "../packages/ui-js/libs";

function main(){
    uiIcon.addIcon({
        code:"test",
        svg:"<svg></svg>",
        url:""
    });
    uiIcon.addIcon = (icon:any) => {
        console.log(icon);
    }
    uiIcon.addIcon({
        code:"test2",
        svg:"<svg></svg>",
        url:""
    });
}

main();