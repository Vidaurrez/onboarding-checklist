const texts = {
    en: {
        // Interface
        appTitle: "New Hire Checklist",
        employeeInfo: "Employee Information",
        employeeName: "Employee name",
        placeholderName: "Full Name",
        department: "Department",
        selectDepartment: "Select a department...",
        dept_adm: "Administration (ADM)",
        dept_afterSales: "After-Sales",
        dept_crm: "CRM",
        dept_reception: "Reception",
        dept_sales: "Sales",
        role: "Role",
        placeholderRole: "Job Title",
        startDate: "Start date",
        departmentTasksTitle: "Department Tasks",
        completionTasksTitle: "Completion Tasks",
        checklistTitle: "{department} Checklist",
        progressText: "{done} of {total} done",

        //Checkbox
        email: "Set up the employee’s email account.",
        ts: "Provision TS Plus access.",
        nbs: "Provision NBS credentials.",
        nbsGold: "Provision NBS Gold credentials.",
        laptop: "Configure the laptop.",
        cellphone: "Configure the company-issued cellphone.",
        syonnet: "Request Syonnet access from Renata.",
        laptopAgreement: "Complete the laptop responsibility agreement.",
        laptopCellphoneAgreement: "Complete the responsibility agreement for the laptop and cellphone.",
        deliverDevices: "Deliver the required devices and access credentials.",
        signedAgreement: "Obtain the signed responsibility agreement.",
    },

    pt: {
        // Interface
        appTitle: "Checklist de Novo Funcionário",
        employeeInfo: "Informações do Funcionário",
        employeeName: "Nome do funcionário",
        placeholderName: "Nome completo",
        department: "Departamento",
        selectDepartment: "Selecione um departamento...",
        dept_adm: "Administração (ADM)",
        dept_afterSales: "Pós-venda",
        dept_crm: "CRM",
        dept_reception: "Recepção",
        dept_sales: "Vendas",
        role: "Cargo",
        placeholderRole: "Título do cargo",
        startDate: "Data de início",
        departmentTasksTitle: "Tarefas do Departamento",
        completionTasksTitle: "Tarefas de Conclusão",
        checklistTitle: "Checklist de {department}",
        progressText: "{done} de {total} concluídas",

        // Checkbox
        email: "Configurar a conta de e-mail do funcionário.",
        ts: "Provisionar acesso ao TS Plus.",
        nbs: "Provisionar credenciais do NBS.",
        nbsGold: "Provisionar credenciais do NBS Gold.",
        laptop: "Configurar o notebook.",
        cellphone: "Configurar o celular corporativo.",
        syonnet: "Solicitar à Renata o acesso ao Syonnet.",
        laptopAgreement: "Preencher o termo de responsabilidade do notebook.",
        laptopCellphoneAgreement: "Preencher o termo de responsabilidade do notebook e do celular.",
        deliverDevices: "Entregar os equipamentos necessários e as credenciais de acesso.",
        signedAgreement: "Obter o termo de responsabilidade assinado.",
    }
}

const checklists = {
    adm: ["email", "ts", "nbs", "laptop", "laptopAgreement"],
    after_sales: ["email", "ts", "nbs", "laptop", "laptopAgreement"],
    crm: ["email", "syonnet", "ts", "nbs", "laptop", "cellphone", "laptopCellphoneAgreement"],
    reception: ["email", "syonnet"],
    sales: ["email", "nbsGold", "laptop", "laptopAgreement"],
}

const completion = ["deliverDevices", "signedAgreement"];

for (const key in checklists) {
    for (const id of checklists[key]) {
        if (!texts.en[id]) {
            console.log("Missing text for:", key, id);
        }
    }
}
for (const id of completion) {
    if (!texts.en[id]) {
        console.log("Missing text for completion:", id);
    }
}
for (const key in texts.en) {
    if (!texts.pt[key]) {
        console.log("Missing pt:", key);
    }
}




