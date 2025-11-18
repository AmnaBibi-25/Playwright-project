import signIn from './auth.global';
import loginData from './test-data/login.json';

async function globalSetup() {
    await signIn(loginData.employee.username, loginData.employee.password, 'employeeAuth.json');
    await signIn(loginData.manager.username, loginData.manager.password, 'managerAuth.json');
}

export default globalSetup;